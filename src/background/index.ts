import type { Resume, Position, Message, MessageResponse } from '../shared/types';
import { storage } from '../shared/storage';

const MESSAGE_ACTIONS = {
  GET_RESUMES: 'getResumes',
  GET_RESUME: 'getResume',
  SAVE_RESUME: 'saveResume',
  DELETE_RESUME: 'deleteResume',
  GET_DEFAULT_RESUME: 'getDefaultResume',
  SET_DEFAULT_RESUME: 'setDefaultResume',
  FILL_FORM: 'fillForm',
  EXTRACT_RESUME: 'extractResume',
  MERGE_RESUMES: 'mergeResumes',
  GET_SETTINGS: 'getSettings',
  SAVE_SETTINGS: 'saveSettings',
  GET_DELIVERY_RECORDS: 'getDeliveryRecords',
  ADD_DELIVERY_RECORD: 'addDeliveryRecord',
  BATCH_DELIVERY_START: 'batchDeliveryStart',
  BATCH_DELIVERY_PROGRESS: 'batchDeliveryProgress',
  EXPORT_DATA: 'exportData',
  IMPORT_DATA: 'importData',
  TEST_AI_MODEL: 'testAiModel',
};

async function handleMessage(message: Message, _sender: chrome.runtime.MessageSender): Promise<MessageResponse> {
  try {
    switch (message.action) {
      case MESSAGE_ACTIONS.GET_RESUMES: {
        const resumes = await storage.getResumes();
        return { success: true, data: resumes };
      }

      case MESSAGE_ACTIONS.GET_RESUME: {
        const { id } = message.payload as { id: number };
        const resume = await storage.getResume(id);
        return { success: true, data: resume };
      }

      case MESSAGE_ACTIONS.SAVE_RESUME: {
        const { resume } = message.payload as { resume: Resume };
        const id = await storage.saveResume(resume);
        return { success: true, data: { id } };
      }

      case MESSAGE_ACTIONS.DELETE_RESUME: {
        const { id } = message.payload as { id: number };
        await storage.deleteResume(id);
        return { success: true };
      }

      case MESSAGE_ACTIONS.GET_DEFAULT_RESUME: {
        const resume = await storage.getDefaultResume();
        return { success: true, data: resume };
      }

      case MESSAGE_ACTIONS.SET_DEFAULT_RESUME: {
        const { id } = message.payload as { id: number };
        await storage.setDefaultResume(id);
        return { success: true };
      }

      case MESSAGE_ACTIONS.FILL_FORM: {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (!tab?.id) {
          return { success: false, error: 'No active tab' };
        }
        const resume = message.payload as Resume;
        try {
          // 获取设置，检查是否配置了AI API
          const settings = await storage.getSettings();
          const hasAiConfig = settings.aiApiKey && settings.aiModel && settings.aiApiUrl;
          
          const response = await chrome.tabs.sendMessage(tab.id, {
            action: 'autoFill',
            resume,
            useAi: hasAiConfig,
            settings: hasAiConfig ? settings : null
          });
          return response;
        } catch (error) {
          console.error('Error sending message to content script:', error);
          return { success: false, error: '无法连接到页面，请刷新页面后重试' };
        }
      }

      case MESSAGE_ACTIONS.EXTRACT_RESUME: {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (!tab?.id) {
          return { success: false, error: 'No active tab' };
        }
        try {
          // 先获取设置，检查是否配置了AI API
          const settings = await storage.getSettings();
          const hasAiConfig = settings.aiApiKey && settings.aiModel && settings.aiApiUrl;
          
          const response = await chrome.tabs.sendMessage(tab.id, {
            action: 'extractResume',
            payload: { useAi: hasAiConfig, settings: hasAiConfig ? settings : null }
          });
          return { success: response.success, data: response.resume, error: response.error };
        } catch (error) {
          console.error('Error sending message to content script:', error);
          return { success: false, error: '无法连接到页面，请刷新页面后重试' };
        }
      }

      case MESSAGE_ACTIONS.GET_SETTINGS: {
        const settings = await storage.getSettings();
        return { success: true, data: settings };
      }

      case MESSAGE_ACTIONS.SAVE_SETTINGS: {
        const { settings } = message.payload as { settings: Record<string, unknown> };
        await storage.saveSettings(settings);
        return { success: true };
      }

      case MESSAGE_ACTIONS.GET_DELIVERY_RECORDS: {
        const { limit } = message.payload as { limit?: number };
        const records = await storage.getDeliveryRecords(limit);
        return { success: true, data: records };
      }

      case MESSAGE_ACTIONS.ADD_DELIVERY_RECORD: {
        const { record } = message.payload as { record: Parameters<typeof storage.addDeliveryRecord>[0] };
        const id = await storage.addDeliveryRecord(record);
        return { success: true, data: { id } };
      }

      case MESSAGE_ACTIONS.BATCH_DELIVERY_START: {
        const { positions } = message.payload as { positions: Position[] };
        return await handleBatchDelivery(positions);
      }

      case MESSAGE_ACTIONS.EXPORT_DATA: {
        const data = await storage.exportData();
        return { success: true, data };
      }

      case MESSAGE_ACTIONS.IMPORT_DATA: {
        const { jsonData } = message.payload as { jsonData: string };
        await storage.importData(jsonData);
        return { success: true };
      }

      case MESSAGE_ACTIONS.TEST_AI_MODEL: {
        const { settings } = message.payload as { settings: any };
        try {
          // 测试AI模型连接
          const response = await fetch(settings.aiApiUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${settings.aiApiKey}`,
            },
            body: JSON.stringify({
              model: settings.aiModel,
              messages: [
                {
                  role: 'user',
                  content: '测试连接，请返回"连接成功"',
                },
              ],
              max_tokens: 10,
            }),
          });

          if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            return {
              success: false,
              error: `API请求失败: ${response.status} ${response.statusText} ${errorData.error?.message || ''}`,
            };
          }

          const data = await response.json();
          if (data.choices && data.choices.length > 0) {
            return { success: true, data: { response: data.choices[0].message?.content } };
          } else {
            return { success: false, error: 'API返回格式错误' };
          }
        } catch (error) {
          console.error('AI model test error:', error);
          return {
            success: false,
            error: error instanceof Error ? error.message : '测试失败',
          };
        }
      }

      case MESSAGE_ACTIONS.MERGE_RESUMES: {
        const { resumeIds } = message.payload as { resumeIds: number[] };
        try {
          // 获取设置，检查是否配置了AI API
          const settings = await storage.getSettings();
          const hasAiConfig = settings.aiApiKey && settings.aiModel && settings.aiApiUrl;
          
          if (!hasAiConfig) {
            return { success: false, error: '请先配置AI API设置' };
          }
          
          // 获取要合并的简历
          const resumes: Resume[] = [];
          for (const id of resumeIds) {
            const resume = await storage.getResume(id);
            if (resume) {
              resumes.push(resume);
            }
          }
          
          if (resumes.length < 2) {
            return { success: false, error: '至少需要两个简历才能合并' };
          }
          
          // 使用AI合并简历
          const mergedResume = await aiMergeResumes(resumes, settings);
          
          // 保存合并后的简历
          const id = await storage.saveResume(mergedResume);
          
          return { success: true, data: { resume: mergedResume, id } };
        } catch (error) {
          console.error('Resume merge error:', error);
          return {
            success: false,
            error: error instanceof Error ? error.message : '合并失败',
          };
        }
      }

      default:
        return { success: false, error: `Unknown action: ${message.action}` };
    }
  } catch (error) {
    console.error('Message handler error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

async function aiMergeResumes(resumes: Resume[], settings: any): Promise<Resume> {
  try {
    const prompt = `请智能合并以下多个简历，生成一个完整、准确的综合简历。

简历信息：
${JSON.stringify(resumes, null, 2)}

合并要求：
1. 基本信息：选择最完整、最新的信息，如果有冲突，优先选择更详细的信息
2. 教育经历：合并所有教育经历，按时间倒序排列
3. 工作经历：合并所有工作经历，按时间倒序排列，去重相似的经历
4. 项目经验：合并所有项目经验，去重相似的项目
5. 技能：合并所有技能，去重
6. 语言技能：合并所有语言技能，保留最高水平
7. 证书：合并所有证书，去重
8. 其他信息：合并所有有价值的信息，去重

请返回一个标准的简历JSON对象，包含以下结构：
- id: 不设置（会自动生成）
- name: 简历名称，格式为"合并简历_时间戳"
- version: 1
- isDefault: false
- basicInfo: 基本信息
- education: 教育经历数组
- workExperience: 工作经历数组
- internshipExperience: 实习经历数组
- projects: 项目经验数组
- skills: 技能数组
- languageSkills: 语言技能数组
- certificates: 证书数组
- trainingExperience: 培训经历数组
- socialActivities: 社会活动数组
- others: 其他信息
- createdAt: 当前时间戳
- updatedAt: 当前时间戳

请确保返回的JSON格式正确，不要包含任何解释性文字，直接返回JSON对象。`;

    // 发送请求到AI API
    const response = await fetch(settings.aiApiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${settings.aiApiKey}`,
      },
      body: JSON.stringify({
        model: settings.aiModel,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
        max_tokens: 4000,
      }),
    });

    if (!response.ok) {
      throw new Error(`AI API请求失败: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    if (!data.choices || data.choices.length === 0) {
      throw new Error('AI API返回格式错误');
    }

    // 解析AI的响应
    const aiResponse = data.choices[0].message?.content || '';
    const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('AI返回格式错误，无法解析JSON');
    }

    const mergedResume = JSON.parse(jsonMatch[0]);
    
    // 确保必要的字段存在
    mergedResume.id = undefined;
    mergedResume.name = mergedResume.name || `合并简历_${Date.now()}`;
    mergedResume.version = 1;
    mergedResume.isDefault = false;
    mergedResume.createdAt = Date.now();
    mergedResume.updatedAt = Date.now();
    
    return mergedResume as Resume;
  } catch (error) {
    console.error('AI resume merge error:', error);
    throw error;
  }
}

async function handleBatchDelivery(positions: Position[]): Promise<MessageResponse> {
  const results: { position: Position; success: boolean; error?: string }[] = [];

  for (let i = 0; i < positions.length; i++) {
    const position = positions[i];
    try {
      const tab = await chrome.tabs.create({
        url: position.url,
        active: false,
      });

      await new Promise<void>((resolve) => {
        chrome.tabs.onUpdated.addListener(function listener(tabId, changeInfo) {
          if (tabId === tab.id && changeInfo.status === 'complete') {
            chrome.tabs.onUpdated.removeListener(listener);
            resolve();
          }
        });
      });

      await chrome.tabs.sendMessage(tab.id!, {
        action: 'autoFill',
      });

      await storage.addDeliveryRecord({
        positionName: position.name,
        companyName: position.company,
        url: position.url,
        salary: position.salary,
        location: position.location,
        deliveryTime: Date.now(),
        status: 'success',
      });

      results.push({ position, success: true });

      await chrome.tabs.sendMessage(tab.id!, {
        action: 'notifyProgress',
        payload: {
          current: i + 1,
          total: positions.length,
        },
      });

      await new Promise((resolve) => setTimeout(resolve, 2000));
    } catch (error) {
      results.push({
        position,
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }

  return { success: true, data: results };
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  handleMessage(message, sender).then(sendResponse);
  return true;
});

chrome.runtime.onInstalled.addListener(() => {
  console.log('Resume Auto Filler installed');
});

export {};
