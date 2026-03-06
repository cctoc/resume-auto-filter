import React, { useState, useEffect } from 'react';
import type { Resume, DeliveryRecord, AppSettings } from '../shared/types';
import { DEFAULT_SETTINGS } from '../shared/storage';

type TabType = 'resumes' | 'records' | 'settings' | 'about';

const OptionsApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('resumes');
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [records, setRecords] = useState<DeliveryRecord[]>([]);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [editingResume, setEditingResume] = useState<Resume | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [resumesRes, recordsRes, settingsRes] = await Promise.all([
        chrome.runtime.sendMessage({ action: 'getResumes' }),
        chrome.runtime.sendMessage({ action: 'getDeliveryRecords', payload: { limit: 100 } }),
        chrome.runtime.sendMessage({ action: 'getSettings' }),
      ]);

      if (resumesRes.success) setResumes(resumesRes.data || []);
      if (recordsRes.success) setRecords(recordsRes.data || []);
      const loadedSettings = settingsRes.success ? settingsRes.data : null;
      if (loadedSettings) setSettings(loadedSettings as AppSettings);
    } catch (error) {
      console.error('Failed to load data:', error);
    }
  };

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleSaveResume = async (resume: Resume) => {
    try {
      await chrome.runtime.sendMessage({
        action: 'saveResume',
        payload: { resume },
      });
      await loadData();
      setEditingResume(null);
      showMessage('success', '简历保存成功');
    } catch (error) {
      showMessage('error', '保存失败');
    }
  };

  const handleDeleteResume = async (id: number) => {
    if (!confirm('确定要删除这份简历吗？')) return;
    try {
      await chrome.runtime.sendMessage({
        action: 'deleteResume',
        payload: { id },
      });
      await loadData();
      showMessage('success', '删除成功');
    } catch (error) {
      showMessage('error', '删除失败');
    }
  };

  const handleSetDefault = async (id: number) => {
    try {
      await chrome.runtime.sendMessage({
        action: 'setDefaultResume',
        payload: { id },
      });
      await loadData();
      showMessage('success', '设置成功');
    } catch (error) {
      showMessage('error', '设置失败');
    }
  };

  const handleSaveSettings = async () => {
    try {
      await chrome.runtime.sendMessage({
        action: 'saveSettings',
        payload: { settings },
      });
      showMessage('success', '设置保存成功');
    } catch (error) {
      showMessage('error', '保存失败');
    }
  };

  const handleExport = async () => {
    try {
      const data = await chrome.runtime.sendMessage({ action: 'exportData' });
      if (data.success) {
        const blob = new Blob([JSON.stringify(data.data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `resume-backup-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showMessage('success', '导出成功');
      }
    } catch (error) {
      showMessage('error', '导出失败');
    }
  };

  const handleImport = async () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          await chrome.runtime.sendMessage({
            action: 'importData',
            payload: { jsonData: event.target?.result as string },
          });
          await loadData();
          showMessage('success', '导入成功');
        } catch (error) {
          showMessage('error', '导入失败');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const createNewResume = () => {
    setEditingResume({
      name: '新简历',
      version: 1,
      isDefault: resumes.length === 0,
      basicInfo: {
        name: '',
        gender: '',
        age: 0,
        dateOfBirth: '',
        workYears: 0,
        email: '',
        phone: '',
        city: '',
        hometownCity: '',
        photo: '',
        maritalStatus: '',
        politicalStatus: '',
        ethnicity: '',
        height: 0,
        weight: 0,
        idNumber: '',
        contactAddress: '',
        healthStatus: '',
        emergencyContact: '',
        emergencyPhone: '',
        partyJoinDate: '',
        professionalTitle: '',
        povertyCertificate: '',
        registeredResidence: '',
        livingAddress: '',
        expectedSalary: { min: 0, max: 0, currency: 'CNY' },
      },
      education: [],
      workExperience: [],
      internshipExperience: [],
      projects: [],
      skills: [],
      languageSkills: [],
      certificates: [],
      trainingExperience: [],
      socialActivities: [],
      others: { 
        selfIntroduction: '', 
        awards: [],
        hobbies: [],
        references: [],
        keyAchievements: '',
        rewardsAndPunishments: '',
        interestsAndSpecialties: '',
        hasMilitaryService: '',
        pendingMatters: '',
        familyMembers: [],
        otherIllnesses: ''
      },
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
  };

  return (
    <div className="options-container">
      <header className="options-header">
        <h1>简历自动填写助手</h1>
        {message && <div className={`message ${message.type}`}>{message.text}</div>}
      </header>

      <div className="options-body">
        <nav className="options-nav">
          <button
            className={`nav-item ${activeTab === 'resumes' ? 'active' : ''}`}
            onClick={() => setActiveTab('resumes')}
          >
            简历管理
          </button>
          <button
            className={`nav-item ${activeTab === 'records' ? 'active' : ''}`}
            onClick={() => setActiveTab('records')}
          >
            投递记录
          </button>
          <button
            className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            基本设置
          </button>
          <button
            className={`nav-item ${activeTab === 'about' ? 'active' : ''}`}
            onClick={() => setActiveTab('about')}
          >
            关于
          </button>
        </nav>

        <main className="options-content">
          {activeTab === 'resumes' && (
            <ResumesTab
              resumes={resumes}
              editingResume={editingResume}
              onEdit={setEditingResume}
              onSave={handleSaveResume}
              onDelete={handleDeleteResume}
              onSetDefault={handleSetDefault}
              onCreate={createNewResume}
            />
          )}
          {activeTab === 'records' && (
            <RecordsTab records={records} />
          )}
          {activeTab === 'settings' && (
            <SettingsTab
              settings={settings}
              onChange={setSettings}
              onSave={handleSaveSettings}
              onExport={handleExport}
              onImport={handleImport}
              onShowMessage={showMessage}
            />
          )}
          {activeTab === 'about' && <AboutTab />}
        </main>
      </div>
    </div>
  );
};

interface ResumesTabProps {
  resumes: Resume[];
  editingResume: Resume | null;
  onEdit: (resume: Resume | null) => void;
  onSave: (resume: Resume) => void;
  onDelete: (id: number) => void;
  onSetDefault: (id: number) => void;
  onCreate: () => void;
}

const ResumesTab: React.FC<ResumesTabProps> = ({
  resumes,
  editingResume,
  onEdit,
  onSave,
  onDelete,
  onSetDefault,
  onCreate,
}) => {
  const [selectedResumes, setSelectedResumes] = useState<number[]>([]);

  if (editingResume) {
    return (
      <ResumeEditor
        resume={editingResume}
        onSave={onSave}
        onCancel={() => onEdit(null)}
      />
    );
  }

  const handleToggleSelect = (id: number) => {
    setSelectedResumes(prev => {
      if (prev.includes(id)) {
        return prev.filter(resumeId => resumeId !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const handleMergeResumes = async () => {
    if (selectedResumes.length < 2) {
      alert('请至少选择两个简历进行合并');
      return;
    }

    try {
      const response = await chrome.runtime.sendMessage({
        action: 'mergeResumes',
        payload: { resumeIds: selectedResumes }
      });

      if (response.success) {
        alert('简历合并成功！');
        // 重新加载简历列表
        window.location.reload();
      } else {
        alert(`合并失败: ${response.error || '未知错误'}`);
      }
    } catch (error) {
      alert('合并失败: 无法连接到后台服务');
    }
  };

  return (
    <div className="tab-content">
      <div className="tab-header">
        <h2>简历管理</h2>
        <div className="header-actions">
          {selectedResumes.length >= 2 && (
            <button className="btn-primary" onClick={handleMergeResumes}>
              智能合并简历
            </button>
          )}
          <button className="btn-primary" onClick={onCreate}>
            新建简历
          </button>
        </div>
      </div>
      {resumes.length === 0 ? (
        <p className="empty-state">暂无简历，点击"新建简历"开始创建</p>
      ) : (
        <ul className="resume-list">
          {resumes.map((resume) => (
            <li key={resume.id} className="resume-item">
              <div className="resume-checkbox">
                <input
                  type="checkbox"
                  checked={selectedResumes.includes(resume.id!)}
                  onChange={() => handleToggleSelect(resume.id!)}
                />
              </div>
              <div className="resume-info">
                <span className="resume-name">
                  {resume.name}
                  {resume.isDefault && <span className="tag-default">默认</span>}
                </span>
                <span className="resume-meta">
                  {resume.basicInfo.name || '未填写姓名'} • {resume.basicInfo.email || '未填写邮箱'}
                </span>
              </div>
              <div className="resume-actions">
                <button className="btn-sm" onClick={() => onEdit(resume)}>
                  编辑
                </button>
                {!resume.isDefault && (
                  <button className="btn-sm" onClick={() => onSetDefault(resume.id!)}>
                    设为默认
                  </button>
                )}
                <button className="btn-sm btn-danger" onClick={() => onDelete(resume.id!)}>
                  删除
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

interface ResumeEditorProps {
  resume: Resume;
  onSave: (resume: Resume) => void;
  onCancel: () => void;
}

const ResumeEditor: React.FC<ResumeEditorProps> = ({ resume, onSave, onCancel }) => {
  const [formData, setFormData] = useState<Resume>(resume);

  const toDisplayLabel = (camelCaseKey: string): string => {
    return camelCaseKey
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (str) => str.toUpperCase())
      .trim();
  };

  const handleChange = (path: string, value: unknown) => {
    const parts = path.split('.');
    const newData = { ...formData };
    let obj: Record<string, unknown> = newData;
    for (let i = 0; i < parts.length - 1; i++) {
      obj[parts[i]] = { ...(obj[parts[i]] as object) };
      obj = obj[parts[i]] as Record<string, unknown>;
    }
    obj[parts[parts.length - 1]] = value;
    setFormData(newData);
  };

  return (
    <div className="tab-content">
      <div className="tab-header">
        <h2>{resume.id ? '编辑简历' : '新建简历'}</h2>
      </div>
      <div className="form-section">
        <h3>基本信息</h3>
        <div className="form-grid">
          <div className="form-group">
            <label>简历名称</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>姓名</label>
            <input
              type="text"
              value={formData.basicInfo.name}
              onChange={(e) => handleChange('basicInfo.name', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>性别</label>
            <select
              value={formData.basicInfo.gender}
              onChange={(e) => handleChange('basicInfo.gender', e.target.value)}
            >
              <option value="">请选择</option>
              <option value="男">男</option>
              <option value="女">女</option>
            </select>
          </div>
          <div className="form-group">
            <label>年龄</label>
            <input
              type="number"
              value={formData.basicInfo.age}
              onChange={(e) => handleChange('basicInfo.age', parseInt(e.target.value) || 0)}
            />
          </div>
          <div className="form-group">
            <label>出生日期</label>
            <input
              type="date"
              value={formData.basicInfo.dateOfBirth}
              onChange={(e) => handleChange('basicInfo.dateOfBirth', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>工作年限</label>
            <input
              type="number"
              value={formData.basicInfo.workYears}
              onChange={(e) => handleChange('basicInfo.workYears', parseInt(e.target.value) || 0)}
            />
          </div>
          <div className="form-group">
            <label>邮箱</label>
            <input
              type="email"
              value={formData.basicInfo.email}
              onChange={(e) => handleChange('basicInfo.email', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>手机号</label>
            <input
              type="tel"
              value={formData.basicInfo.phone}
              onChange={(e) => handleChange('basicInfo.phone', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>所在城市</label>
            <input
              type="text"
              value={formData.basicInfo.city}
              onChange={(e) => handleChange('basicInfo.city', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>户籍城市</label>
            <input
              type="text"
              value={formData.basicInfo.hometownCity}
              onChange={(e) => handleChange('basicInfo.hometownCity', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>身份证号</label>
            <input
              type="text"
              value={formData.basicInfo.idNumber}
              onChange={(e) => handleChange('basicInfo.idNumber', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>联系地址</label>
            <input
              type="text"
              value={formData.basicInfo.contactAddress}
              onChange={(e) => handleChange('basicInfo.contactAddress', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>现居住地址</label>
            <input
              type="text"
              value={formData.basicInfo.livingAddress}
              onChange={(e) => handleChange('basicInfo.livingAddress', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>户籍所在地</label>
            <input
              type="text"
              value={formData.basicInfo.registeredResidence}
              onChange={(e) => handleChange('basicInfo.registeredResidence', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>婚姻状况</label>
            <select
              value={formData.basicInfo.maritalStatus}
              onChange={(e) => handleChange('basicInfo.maritalStatus', e.target.value)}
            >
              <option value="">请选择</option>
              <option value="未婚">未婚</option>
              <option value="已婚">已婚</option>
              <option value="离异">离异</option>
            </select>
          </div>
          <div className="form-group">
            <label>政治面貌</label>
            <select
              value={formData.basicInfo.politicalStatus}
              onChange={(e) => handleChange('basicInfo.politicalStatus', e.target.value)}
            >
              <option value="">请选择</option>
              <option value="群众">群众</option>
              <option value="共青团员">共青团员</option>
              <option value="中共党员">中共党员</option>
            </select>
          </div>
          <div className="form-group">
            <label>民族</label>
            <input
              type="text"
              value={formData.basicInfo.ethnicity}
              onChange={(e) => handleChange('basicInfo.ethnicity', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>身高(cm)</label>
            <input
              type="number"
              value={formData.basicInfo.height}
              onChange={(e) => handleChange('basicInfo.height', parseInt(e.target.value) || 0)}
            />
          </div>
          <div className="form-group">
            <label>体重(kg)</label>
            <input
              type="number"
              value={formData.basicInfo.weight}
              onChange={(e) => handleChange('basicInfo.weight', parseInt(e.target.value) || 0)}
            />
          </div>
          <div className="form-group">
            <label>健康状况</label>
            <input
              type="text"
              value={formData.basicInfo.healthStatus}
              onChange={(e) => handleChange('basicInfo.healthStatus', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>紧急联系人</label>
            <input
              type="text"
              value={formData.basicInfo.emergencyContact}
              onChange={(e) => handleChange('basicInfo.emergencyContact', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>紧急联系电话</label>
            <input
              type="tel"
              value={formData.basicInfo.emergencyPhone}
              onChange={(e) => handleChange('basicInfo.emergencyPhone', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>入党时间</label>
            <input
              type="date"
              value={formData.basicInfo.partyJoinDate}
              onChange={(e) => handleChange('basicInfo.partyJoinDate', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>专业技术职务</label>
            <input
              type="text"
              value={formData.basicInfo.professionalTitle}
              onChange={(e) => handleChange('basicInfo.professionalTitle', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>贫困证明</label>
            <select
              value={formData.basicInfo.povertyCertificate}
              onChange={(e) => handleChange('basicInfo.povertyCertificate', e.target.value)}
            >
              <option value="">请选择</option>
              <option value="有">有</option>
              <option value="无">无</option>
            </select>
          </div>
          <div className="form-group">
            <label>期望薪资(最小)</label>
            <input
              type="number"
              value={formData.basicInfo.expectedSalary.min}
              onChange={(e) => handleChange('basicInfo.expectedSalary.min', parseInt(e.target.value) || 0)}
            />
          </div>
          <div className="form-group">
            <label>期望薪资(最大)</label>
            <input
              type="number"
              value={formData.basicInfo.expectedSalary.max}
              onChange={(e) => handleChange('basicInfo.expectedSalary.max', parseInt(e.target.value) || 0)}
            />
          </div>
          {/* 动态字段 */}
          {Object.entries(formData.basicInfo).map(([key, value]) => {
            // 跳过预定义字段
            const predefinedFields = [
              'name', 'gender', 'age', 'dateOfBirth', 'workYears', 'email', 'phone', 'city', 'hometownCity',
              'photo', 'maritalStatus', 'politicalStatus', 'ethnicity', 'height', 'weight', 'idNumber',
              'contactAddress', 'healthStatus', 'emergencyContact', 'emergencyPhone', 'partyJoinDate',
              'professionalTitle', 'povertyCertificate', 'registeredResidence', 'livingAddress', 'expectedSalary'
            ];
            if (!predefinedFields.includes(key)) {
              return (
                <div key={key} className="form-group">
                  <label>{toDisplayLabel(key)}</label>
                  <input
                    type="text"
                    value={String(value)}
                    onChange={(e) => handleChange(`basicInfo.${key}`, e.target.value)}
                  />
                </div>
              );
            }
            return null;
          })}
        </div>
      </div>

      <div className="form-section">
        <h3>自我评价</h3>
        <textarea
          value={formData.others.selfIntroduction}
          onChange={(e) => handleChange('others.selfIntroduction', e.target.value)}
          rows={4}
          placeholder="介绍一下自己..."
        />
      </div>

      <div className="form-section">
        <h3>其他信息</h3>
        <div className="form-grid">
          <div className="form-group">
            <label>主要业绩</label>
            <textarea
              value={formData.others.keyAchievements}
              onChange={(e) => handleChange('others.keyAchievements', e.target.value)}
              rows={3}
              placeholder="请填写主要业绩..."
            />
          </div>
          <div className="form-group">
            <label>奖惩情况</label>
            <textarea
              value={formData.others.rewardsAndPunishments}
              onChange={(e) => handleChange('others.rewardsAndPunishments', e.target.value)}
              rows={3}
              placeholder="请填写奖惩情况..."
            />
          </div>
          <div className="form-group">
            <label>兴趣特长</label>
            <textarea
              value={formData.others.interestsAndSpecialties}
              onChange={(e) => handleChange('others.interestsAndSpecialties', e.target.value)}
              rows={3}
              placeholder="请填写兴趣特长..."
            />
          </div>
          <div className="form-group">
            <label>是否服兵役</label>
            <select
              value={formData.others.hasMilitaryService}
              onChange={(e) => handleChange('others.hasMilitaryService', e.target.value)}
            >
              <option value="">请选择</option>
              <option value="是">是</option>
              <option value="否">否</option>
            </select>
          </div>
          <div className="form-group">
            <label>未了事项</label>
            <textarea
              value={formData.others.pendingMatters}
              onChange={(e) => handleChange('others.pendingMatters', e.target.value)}
              rows={3}
              placeholder="请填写未了事项..."
            />
          </div>
          <div className="form-group">
            <label>其他疾病</label>
            <textarea
              value={formData.others.otherIllnesses}
              onChange={(e) => handleChange('others.otherIllnesses', e.target.value)}
              rows={3}
              placeholder="请填写其他疾病..."
            />
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button className="btn-primary" onClick={() => onSave(formData)}>
          保存
        </button>
        <button className="btn-secondary" onClick={onCancel}>
          取消
        </button>
      </div>
    </div>
  );
};

interface RecordsTabProps {
  records: DeliveryRecord[];
}

const RecordsTab: React.FC<RecordsTabProps> = ({ records }) => {
  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="tab-content">
      <div className="tab-header">
        <h2>投递记录</h2>
      </div>
      {records.length === 0 ? (
        <p className="empty-state">暂无投递记录</p>
      ) : (
        <ul className="records-list">
          {records.map((record) => (
            <li key={record.id} className="record-item">
              <div className="record-info">
                <span className="position-name">{record.positionName}</span>
                <span className="company-name">{record.companyName}</span>
              </div>
              <div className="record-meta">
                <span className={`status ${record.status}`}>{record.status}</span>
                <span className="time">{formatDate(record.deliveryTime)}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

interface SettingsTabProps {
  settings: AppSettings;
  onChange: (settings: AppSettings) => void;
  onSave: () => void;
  onExport: () => void;
  onImport: () => void;
  onShowMessage: (type: 'success' | 'error', text: string) => void;
}

const SettingsTab: React.FC<SettingsTabProps> = ({
  settings,
  onChange,
  onSave,
  onExport,
  onImport,
  onShowMessage,
}) => {
  const handleProviderChange = (provider: 'openai' | 'claude' | 'aliyun' | 'deepseek') => {
    let defaultModel = 'gpt-3.5-turbo';
    let defaultApiUrl = 'https://api.openai.com/v1/chat/completions';

    switch (provider) {
      case 'aliyun':
        defaultModel = 'qwen-turbo';
        defaultApiUrl = 'https://dashscope.aliyuncs.com/api/v1/chat/completions';
        break;
      case 'deepseek':
        defaultModel = 'deepseek-chat';
        defaultApiUrl = 'https://api.deepseek.com/v1/chat/completions';
        break;
      case 'claude':
        defaultModel = 'claude-3-opus-20240229';
        defaultApiUrl = 'https://api.anthropic.com/v1/messages';
        break;
    }

    onChange({ 
      ...settings, 
      aiProvider: provider,
      aiModel: defaultModel,
      aiApiUrl: defaultApiUrl
    });
  };

  return (
    <div className="tab-content">
      <div className="tab-header">
        <h2>基本设置</h2>
      </div>

      <div className="form-section">
        <h3>AI 设置</h3>
        <div className="form-group">
          <label>AI 提供商</label>
          <select
            value={settings.aiProvider}
            onChange={(e) => handleProviderChange(e.target.value as 'openai' | 'claude' | 'aliyun' | 'deepseek')}
          >
            <option value="openai">OpenAI</option>
            <option value="claude">Claude</option>
            <option value="aliyun">阿里云</option>
            <option value="deepseek">DeepSeek</option>
          </select>
        </div>
        <div className="form-group">
          <label>API Key</label>
          <input
            type="password"
            value={settings.aiApiKey}
            onChange={(e) => onChange({ ...settings, aiApiKey: e.target.value })}
            placeholder="输入您的API Key"
          />
        </div>
        <div className="form-group">
          <label>模型</label>
          <input
            type="text"
            value={settings.aiModel}
            onChange={(e) => onChange({ ...settings, aiModel: e.target.value })}
            placeholder="输入模型名称"
          />
        </div>
        <div className="form-group">
          <label>API URL</label>
          <input
            type="text"
            value={settings.aiApiUrl}
            onChange={(e) => onChange({ ...settings, aiApiUrl: e.target.value })}
            placeholder="输入API URL"
          />
        </div>
        <div className="form-group">
          <button 
            className="btn-secondary" 
            onClick={async () => {
              try {
                const response = await chrome.runtime.sendMessage({ 
                  action: 'testAiModel',
                  payload: { settings }
                });
                if (response.success) {
                  onShowMessage('success', '模型测试成功，API连接正常');
                } else {
                  onShowMessage('error', `测试失败: ${response.error || '未知错误'}`);
                }
              } catch (error) {
                onShowMessage('error', '测试失败: 无法连接到后台服务');
              }
            }}
          >
            测试模型连接
          </button>
        </div>
      </div>

      <div className="form-section">
        <h3>功能设置</h3>
        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              checked={settings.autoSubmit}
              onChange={(e) => onChange({ ...settings, autoSubmit: e.target.checked })}
            />
            自动提交表单
          </label>
        </div>
        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              checked={settings.showNotifications}
              onChange={(e) => onChange({ ...settings, showNotifications: e.target.checked })}
            />
            显示通知
          </label>
        </div>
      </div>

      <div className="form-section">
        <h3>数据管理</h3>
        <div className="button-group">
          <button className="btn-secondary" onClick={onExport}>
            导出数据
          </button>
          <button className="btn-secondary" onClick={onImport}>
            导入数据
          </button>
        </div>
      </div>

      <div className="form-actions">
        <button className="btn-primary" onClick={onSave}>
          保存设置
        </button>
      </div>
    </div>
  );
};

const AboutTab: React.FC = () => {
  return (
    <div className="tab-content">
      <div className="tab-header">
        <h2>关于</h2>
      </div>
      <div className="about-content">
        <h3>简历自动填写助手</h3>
        <p>版本: 1.0.0</p>
        <p>帮助您自动填写招聘网站的简历表单，提高求职效率。</p>
        <hr />
        <h4>功能特点</h4>
        <ul>
          <li>智能识别网页表单字段</li>
          <li>支持多个简历版本管理</li>
          <li>本地加密存储，保护隐私</li>
          <li>批量投递功能</li>
        </ul>
      </div>
    </div>
  );
};

export default OptionsApp;
