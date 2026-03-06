import{s as r}from"../chunks/storage.js";const n={GET_RESUMES:"getResumes",GET_RESUME:"getResume",SAVE_RESUME:"saveResume",DELETE_RESUME:"deleteResume",GET_DEFAULT_RESUME:"getDefaultResume",SET_DEFAULT_RESUME:"setDefaultResume",FILL_FORM:"fillForm",EXTRACT_RESUME:"extractResume",MERGE_RESUMES:"mergeResumes",GET_SETTINGS:"getSettings",SAVE_SETTINGS:"saveSettings",GET_DELIVERY_RECORDS:"getDeliveryRecords",ADD_DELIVERY_RECORD:"addDeliveryRecord",BATCH_DELIVERY_START:"batchDeliveryStart",BATCH_DELIVERY_PROGRESS:"batchDeliveryProgress",EXPORT_DATA:"exportData",IMPORT_DATA:"importData",TEST_AI_MODEL:"testAiModel"};async function R(t,l){var u,c;try{switch(t.action){case n.GET_RESUMES:return{success:!0,data:await r.getResumes()};case n.GET_RESUME:{const{id:e}=t.payload;return{success:!0,data:await r.getResume(e)}}case n.SAVE_RESUME:{const{resume:e}=t.payload;return{success:!0,data:{id:await r.saveResume(e)}}}case n.DELETE_RESUME:{const{id:e}=t.payload;return await r.deleteResume(e),{success:!0}}case n.GET_DEFAULT_RESUME:return{success:!0,data:await r.getDefaultResume()};case n.SET_DEFAULT_RESUME:{const{id:e}=t.payload;return await r.setDefaultResume(e),{success:!0}}case n.FILL_FORM:{const[e]=await chrome.tabs.query({active:!0,currentWindow:!0});if(!(e!=null&&e.id))return{success:!1,error:"No active tab"};const s=t.payload;try{const a=await r.getSettings(),o=a.aiApiKey&&a.aiModel&&a.aiApiUrl;return await chrome.tabs.sendMessage(e.id,{action:"autoFill",resume:s,useAi:o,settings:o?a:null})}catch(a){return console.error("Error sending message to content script:",a),{success:!1,error:"无法连接到页面，请刷新页面后重试"}}}case n.EXTRACT_RESUME:{const[e]=await chrome.tabs.query({active:!0,currentWindow:!0});if(!(e!=null&&e.id))return{success:!1,error:"No active tab"};try{const s=await r.getSettings(),a=s.aiApiKey&&s.aiModel&&s.aiApiUrl,o=await chrome.tabs.sendMessage(e.id,{action:"extractResume",payload:{useAi:a,settings:a?s:null}});return{success:o.success,data:o.resume,error:o.error}}catch(s){return console.error("Error sending message to content script:",s),{success:!1,error:"无法连接到页面，请刷新页面后重试"}}}case n.GET_SETTINGS:return{success:!0,data:await r.getSettings()};case n.SAVE_SETTINGS:{const{settings:e}=t.payload;return await r.saveSettings(e),{success:!0}}case n.GET_DELIVERY_RECORDS:{const{limit:e}=t.payload;return{success:!0,data:await r.getDeliveryRecords(e)}}case n.ADD_DELIVERY_RECORD:{const{record:e}=t.payload;return{success:!0,data:{id:await r.addDeliveryRecord(e)}}}case n.BATCH_DELIVERY_START:{const{positions:e}=t.payload;return await S(e)}case n.EXPORT_DATA:return{success:!0,data:await r.exportData()};case n.IMPORT_DATA:{const{jsonData:e}=t.payload;return await r.importData(e),{success:!0}}case n.TEST_AI_MODEL:{const{settings:e}=t.payload;try{const s=await fetch(e.aiApiUrl,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e.aiApiKey}`},body:JSON.stringify({model:e.aiModel,messages:[{role:"user",content:'测试连接，请返回"连接成功"'}],max_tokens:10})});if(!s.ok){const o=await s.json().catch(()=>({}));return{success:!1,error:`API请求失败: ${s.status} ${s.statusText} ${((u=o.error)==null?void 0:u.message)||""}`}}const a=await s.json();return a.choices&&a.choices.length>0?{success:!0,data:{response:(c=a.choices[0].message)==null?void 0:c.content}}:{success:!1,error:"API返回格式错误"}}catch(s){return console.error("AI model test error:",s),{success:!1,error:s instanceof Error?s.message:"测试失败"}}}case n.MERGE_RESUMES:{const{resumeIds:e}=t.payload;try{const s=await r.getSettings();if(!(s.aiApiKey&&s.aiModel&&s.aiApiUrl))return{success:!1,error:"请先配置AI API设置"};const o=[];for(const m of e){const d=await r.getResume(m);d&&o.push(d)}if(o.length<2)return{success:!1,error:"至少需要两个简历才能合并"};const i=await A(o,s),E=await r.saveResume(i);return{success:!0,data:{resume:i,id:E}}}catch(s){return console.error("Resume merge error:",s),{success:!1,error:s instanceof Error?s.message:"合并失败"}}}default:return{success:!1,error:`Unknown action: ${t.action}`}}}catch(e){return console.error("Message handler error:",e),{success:!1,error:e instanceof Error?e.message:"Unknown error"}}}async function A(t,l){var u;try{const c=`请智能合并以下多个简历，生成一个完整、准确的综合简历。

简历信息：
${JSON.stringify(t,null,2)}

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

请确保返回的JSON格式正确，不要包含任何解释性文字，直接返回JSON对象。`,e=await fetch(l.aiApiUrl,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${l.aiApiKey}`},body:JSON.stringify({model:l.aiModel,messages:[{role:"user",content:c}],max_tokens:4e3})});if(!e.ok)throw new Error(`AI API请求失败: ${e.status} ${e.statusText}`);const s=await e.json();if(!s.choices||s.choices.length===0)throw new Error("AI API返回格式错误");const o=(((u=s.choices[0].message)==null?void 0:u.content)||"").match(/\{[\s\S]*\}/);if(!o)throw new Error("AI返回格式错误，无法解析JSON");const i=JSON.parse(o[0]);return i.id=void 0,i.name=i.name||`合并简历_${Date.now()}`,i.version=1,i.isDefault=!1,i.createdAt=Date.now(),i.updatedAt=Date.now(),i}catch(c){throw console.error("AI resume merge error:",c),c}}async function S(t){const l=[];for(let u=0;u<t.length;u++){const c=t[u];try{const e=await chrome.tabs.create({url:c.url,active:!1});await new Promise(s=>{chrome.tabs.onUpdated.addListener(function a(o,i){o===e.id&&i.status==="complete"&&(chrome.tabs.onUpdated.removeListener(a),s())})}),await chrome.tabs.sendMessage(e.id,{action:"autoFill"}),await r.addDeliveryRecord({positionName:c.name,companyName:c.company,url:c.url,salary:c.salary,location:c.location,deliveryTime:Date.now(),status:"success"}),l.push({position:c,success:!0}),await chrome.tabs.sendMessage(e.id,{action:"notifyProgress",payload:{current:u+1,total:t.length}}),await new Promise(s=>setTimeout(s,2e3))}catch(e){l.push({position:c,success:!1,error:e instanceof Error?e.message:"Unknown error"})}}return{success:!0,data:l}}chrome.runtime.onMessage.addListener((t,l,u)=>(R(t).then(u),!0));chrome.runtime.onInstalled.addListener(()=>{console.log("Resume Auto Filler installed")});
