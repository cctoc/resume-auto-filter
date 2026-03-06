import React, { useState, useEffect } from 'react';
import type { Resume, DeliveryRecord } from '../shared/types';

const PopupApp: React.FC = () => {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [selectedResumeId, setSelectedResumeId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [recentRecords, setRecentRecords] = useState<DeliveryRecord[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const resumesResponse = await chrome.runtime.sendMessage({ action: 'getResumes' });
      if (resumesResponse.success) {
        setResumes(resumesResponse.data || []);
        const defaultResume = (resumesResponse.data as Resume[])?.find((r) => r.isDefault);
        if (defaultResume) {
          setSelectedResumeId(defaultResume.id!);
        }
      }

      const recordsResponse = await chrome.runtime.sendMessage({
        action: 'getDeliveryRecords',
        payload: { limit: 5 },
      });
      if (recordsResponse.success) {
        setRecentRecords(recordsResponse.data || []);
      }
    } catch (error) {
      console.error('Failed to load data:', error);
    }
  };

  const handleFill = async () => {
    if (!selectedResumeId) {
      setMessage({ type: 'error', text: '请先选择一份简历' });
      return;
    }

    setIsLoading(true);
    setMessage(null);

    try {
      const resume = resumes.find((r) => r.id === selectedResumeId);
      if (!resume) {
        throw new Error('简历不存在');
      }

      const response = await chrome.runtime.sendMessage({
        action: 'fillForm',
        payload: resume,
      });

      if (response.success) {
        const results = response.results || [];
        const successCount = results.filter((r: { success: boolean }) => r.success).length;
        setMessage({ type: 'success', text: `简历填写完成，成功填写 ${successCount} 个字段` });
      } else {
        throw new Error(response.error || '填写失败');
      }
    } catch (error) {
      setMessage({
        type: 'error',
        text: error instanceof Error ? error.message : '填写失败，请重试',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleExtract = async () => {
    setIsLoading(true);
    setMessage(null);

    try {
      const response = await chrome.runtime.sendMessage({
        action: 'extractResume',
      });

      if (response.success) {
        const extractedResume = response.data;
        if (extractedResume) {
          // 创建新简历或更新现有简历
          const newResume: Resume = {
            name: `从网站提取的简历_${new Date().toLocaleString()}`,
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
              ...extractedResume.basicInfo,
            },
            education: extractedResume.education || [],
            workExperience: extractedResume.workExperience || [],
            internshipExperience: extractedResume.internshipExperience || [],
            projects: extractedResume.projects || [],
            skills: extractedResume.skills || [],
            languageSkills: extractedResume.languageSkills || [],
            certificates: extractedResume.certificates || [],
            trainingExperience: extractedResume.trainingExperience || [],
            socialActivities: extractedResume.socialActivities || [],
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
              otherIllnesses: '',
              ...extractedResume.others,
            },
            createdAt: Date.now(),
            updatedAt: Date.now(),
          };

          // 保存提取的简历
          const saveResponse = await chrome.runtime.sendMessage({
            action: 'saveResume',
            payload: { resume: newResume },
          });

          if (saveResponse.success) {
            setMessage({ type: 'success', text: '简历信息提取成功，已创建新简历' });
            // 重新加载简历列表
            await loadData();
          } else {
            throw new Error('保存提取的简历失败');
          }
        } else {
          throw new Error('未提取到简历信息');
        }
      } else {
        throw new Error(response.error || '提取失败');
      }
    } catch (error) {
      setMessage({
        type: 'error',
        text: error instanceof Error ? error.message : '提取失败，请重试',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const openSettings = () => {
    chrome.runtime.openOptionsPage();
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="popup-container">
      <header className="popup-header">
        <h1>简历自动填写助手</h1>
      </header>

      <main className="popup-main">
        <section className="resume-section">
          <h2>选择简历</h2>
          <select
            className="resume-select"
            value={selectedResumeId || ''}
            onChange={(e) => setSelectedResumeId(Number(e.target.value))}
          >
            <option value="">请选择简历</option>
            {resumes.map((resume) => (
              <option key={resume.id} value={resume.id}>
                {resume.name} {resume.isDefault ? '(默认)' : ''}
              </option>
            ))}
          </select>
          {resumes.length === 0 && (
            <p className="hint">暂无简历，请先在设置页面创建</p>
          )}
        </section>

        <section className="action-section">
          <button
            className="fill-button"
            onClick={handleFill}
            disabled={isLoading || !selectedResumeId}
          >
            {isLoading ? '填写中...' : '一键填写简历'}
          </button>
          <button
            className="extract-button"
            onClick={handleExtract}
            disabled={isLoading}
          >
            {isLoading ? '提取中...' : '从网站提取简历'}
          </button>
          {message && (
            <div className={`message ${message.type}`}>{message.text}</div>
          )}
        </section>

        {recentRecords.length > 0 && (
          <section className="records-section">
            <h2>最近投递</h2>
            <ul className="records-list">
              {recentRecords.map((record) => (
                <li key={record.id}>
                  <div className="record-info">
                    <span className="position-name">{record.positionName}</span>
                    <span className="company-name">{record.companyName}</span>
                  </div>
                  <div className="record-meta">
                    <span className={`status ${record.status}`}>{record.status === 'success' ? '成功' : '失败'}</span>
                    <span className="time">{formatDate(record.deliveryTime)}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <footer className="popup-footer">
        <button className="settings-button" onClick={openSettings}>
          设置
        </button>
      </footer>
    </div>
  );
};

export default PopupApp;
