type FormElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

interface FormField {
  element: FormElement;
  tagName: string;
  id: string;
  name: string;
  type: string;
  label: string;
  placeholder: string;
  autocomplete: string;
  ariaLabel: string;
}

interface FieldMapping {
  field: FormField;
  resumeField: string;
  confidence: number;
}

interface FillResult {
  element: string;
  success: boolean;
  error?: string;
}

interface Resume {
  id?: number;
  name: string;
  version: number;
  isDefault: boolean;
  basicInfo: {
    name: string;
    gender: string;
    age: number;
    dateOfBirth: string;
    workYears: number;
    email: string;
    phone: string;
    city: string;
    hometownCity: string;
    photo: string;
    maritalStatus: string;
    politicalStatus: string;
    ethnicity: string;
    height: number;
    weight: number;
    idNumber: string;
    contactAddress: string;
    healthStatus: string;
    emergencyContact: string;
    emergencyPhone: string;
    partyJoinDate: string;
    professionalTitle: string;
    povertyCertificate: string;
    registeredResidence: string;
    livingAddress: string;
    expectedSalary: {
      min: number;
      max: number;
      currency: string;
    };
    [key: string]: any;
  };
  education: Array<{
    id: string;
    school: string;
    degree: string;
    major: string;
    educationType: string;
    startDate: string;
    endDate: string;
    degreeType: string;
    studyForm: string;
    admissionPath: string;
    technicalTitle: string;
    professionalExpertise: string;
  }>;
  workExperience: Array<{
    id: string;
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string;
    reasonForLeaving: string;
    isCurrentJob: boolean;
  }>;
  internshipExperience: Array<{
    id: string;
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string;
  }>;
  projects: Array<{
    id: string;
    name: string;
    role: string;
    techStack: string[];
    description: string;
    url: string;
    startDate: string;
    endDate: string;
  }>;
  skills: Array<{
    id: string;
    name: string;
    level: string;
  }>;
  languageSkills: Array<{
    id: string;
    language: string;
    level: string;
  }>;
  certificates: Array<{
    id: string;
    name: string;
    issueDate: string;
    issuer: string;
  }>;
  trainingExperience: Array<{
    id: string;
    name: string;
    organization: string;
    startDate: string;
    endDate: string;
    description: string;
  }>;
  socialActivities: Array<{
    id: string;
    name: string;
    role: string;
    startDate: string;
    endDate: string;
    description: string;
  }>;
  others: {
    selfIntroduction: string;
    awards: string[];
    hobbies: string[];
    references: Array<{
      name: string;
      position: string;
      company: string;
      contact: string;
    }>;
    keyAchievements: string;
    rewardsAndPunishments: string;
    interestsAndSpecialties: string;
    hasMilitaryService: string;
    pendingMatters: string;
    familyMembers: Array<{
      name: string;
      relationship: string;
      occupation: string;
      contact: string;
    }>;
    otherIllnesses: string;
  };
  createdAt: number;
  updatedAt: number;
}

const FIELD_MAPPING_RULES: Record<string, string[]> = {
  name: ['name', '姓名', 'realName', 'real_name', 'userName', 'username'],
  email: ['email', '邮箱', 'mail', 'e-mail', '电子邮箱'],
  phone: ['phone', '手机', 'mobile', 'tel', 'telephone', '联系电话'],
  gender: ['gender', '性别', 'sex'],
  age: ['age', '年龄'],
  dateOfBirth: ['birthday', '出生日期', '出生年月', 'birth date'],
  workYears: ['workYears', '工作年限', '工作经验', 'experience'],
  city: ['city', '城市', 'location', '所在城市', '工作地点'],
  hometownCity: ['hometown', '籍贯', '家乡', '户籍城市'],
  photo: ['photo', '照片', '头像', 'image'],
  maritalStatus: ['maritalStatus', '婚姻状况', '婚姻', '婚姻状态'],
  politicalStatus: ['politicalStatus', '政治面貌', '政治'],
  ethnicity: ['ethnicity', '民族', '种族'],
  height: ['height', '身高'],
  weight: ['weight', '体重'],
  idNumber: ['idNumber', '身份证号', '身份证', 'id card'],
  contactAddress: ['contactAddress', '联系地址', '地址'],
  healthStatus: ['healthStatus', '健康状况', '健康'],
  emergencyContact: ['emergencyContact', '紧急联系人', '紧急联系'],
  emergencyPhone: ['emergencyPhone', '紧急联系电话', '紧急电话'],
  partyJoinDate: ['partyJoinDate', '入党时间', '入党日期'],
  professionalTitle: ['professionalTitle', '专业技术职务', '专业职务'],
  povertyCertificate: ['povertyCertificate', '贫困证明', '贫困'],
  registeredResidence: ['registeredResidence', '户籍所在地', '户籍'],
  livingAddress: ['livingAddress', '现居住地址', '居住地址'],
  expectedSalary: ['salary', '薪资', '期望薪资', 'expectedSalary', 'salaryRange'],
  school: ['school', '学校', 'education', '学历', 'college', 'university'],
  degree: ['degree', '学历', '学位', 'educational'],
  major: ['major', '专业', 'subject'],
  educationType: ['educationType', '教育类型', '教育形式'],
  degreeType: ['degreeType', '学位类型'],
  studyForm: ['studyForm', '学习形式', '学习方式'],
  admissionPath: ['admissionPath', '入学途径', '入学方式'],
  technicalTitle: ['technicalTitle', '专业技术职务', '技术职务'],
  professionalExpertise: ['professionalExpertise', '专业特长', '专业技能'],
  company: ['company', '公司', '工作单位', 'employer', 'corporation'],
  position: ['position', '职位', 'job', 'title', 'jobTitle'],
  description: ['description', '描述', 'content', '工作内容', '职责'],
  reasonForLeaving: ['reasonForLeaving', '离职原因', '离职'],
  isCurrentJob: ['isCurrentJob', '是否当前职位', '是否在职'],
  startDate: ['startDate', '开始日期', '入职日期', '开始时间'],
  endDate: ['endDate', '结束日期', '离职日期', '结束时间'],
  role: ['role', '角色', '职责'],
  techStack: ['techStack', '技术栈', '技术', '技能'],
  url: ['url', '链接', '网址', '网站'],
  language: ['language', '语言'],
  level: ['level', '水平', '等级', '熟练度'],
  issueDate: ['issueDate', '发证日期', '颁发日期', '获得日期'],
  issuer: ['issuer', '发证机构', '颁发机构', '授予机构'],
  organization: ['organization', '培训机构', '培训组织', '组织'],
  selfIntroduction: ['selfIntroduction', '自我评价', '自我介绍', '自我描述'],
  awards: ['awards', '获奖情况', '奖项', '荣誉'],
  hobbies: ['hobbies', '爱好', '兴趣爱好'],
  references: ['references', '推荐人', '参考人'],
  keyAchievements: ['keyAchievements', '主要业绩', '业绩'],
  rewardsAndPunishments: ['rewardsAndPunishments', '奖惩情况', '奖惩'],
  interestsAndSpecialties: ['interestsAndSpecialties', '兴趣特长', '特长'],
  hasMilitaryService: ['hasMilitaryService', '是否服兵役', '兵役'],
  pendingMatters: ['pendingMatters', '未了事项', '未结事项'],
  familyMembers: ['familyMembers', '家庭成员', '家庭'],
  otherIllnesses: ['otherIllnesses', '其他疾病', '疾病'],
};

class FormRecognizer {
  private formSelectors = [
    'form',
    '.resume-form',
    '.job-form',
    '[data-form]',
    '.application-form',
    '#resumeForm',
    'form[action*="apply"]',
    'form[action*="resume"]',
  ];

  private fieldSelectors = [
    'input',
    'select',
    'textarea',
    '[contenteditable="true"]',
  ];

  recognize(): FormField[] {
    let form = this.findForm();
    let fields: FormField[] = [];

    if (form) {
      fields = this.extractFields(form);
      console.log(`Found ${fields.length} form fields`);
    } else {
      // 如果没有找到表单，从整个页面提取信息
      fields = this.extractFieldsFromPage();
      console.log(`Found ${fields.length} fields from page`);
    }

    return fields;
  }

  private findForm(): HTMLElement | null {
    for (const selector of this.formSelectors) {
      const form = document.querySelector(selector) as HTMLElement;
      if (form) return form;
    }
    return document.querySelector('form') as HTMLElement;
  }

  private extractFields(form: HTMLElement): FormField[] {
    const fields: FormField[] = [];
    const elements = form.querySelectorAll<FormElement>(
      this.fieldSelectors.join(', ')
    );

    elements.forEach((element) => {
      if (this.isVisible(element) && !this.isIgnored(element)) {
        fields.push(this.extractFieldInfo(element));
      }
    });

    return fields;
  }

  private extractFieldsFromPage(): FormField[] {
    const fields: FormField[] = [];
    const elements = document.querySelectorAll<FormElement>(
      this.fieldSelectors.join(', ')
    );

    elements.forEach((element) => {
      if (this.isVisible(element) && !this.isIgnored(element)) {
        fields.push(this.extractFieldInfo(element));
      }
    });

    // 从页面文本中提取信息
    const textFields = this.extractTextFields();
    fields.push(...textFields);

    return fields;
  }

  private extractTextFields(): FormField[] {
    const fields: FormField[] = [];
    const textSelectors = ['div', 'span', 'p', 'td', 'th'];
    
    // 尝试识别表格形式的内容
    this.extractTableFields(fields);
    
    // 尝试识别键值对形式的内容
    textSelectors.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      elements.forEach((element) => {
        if (this.isVisible(element as HTMLElement)) {
          const text = element.textContent?.trim() || '';
          if (text) {
            // 检查是否是键值对形式
            const keyValuePair = this.extractKeyValuePair(element as HTMLElement);
            if (keyValuePair) {
              fields.push({
                element: keyValuePair.valueElement as unknown as FormElement,
                tagName: keyValuePair.valueElement.tagName.toLowerCase(),
                id: keyValuePair.valueElement.id || '',
                name: keyValuePair.valueElement.getAttribute('name') || '',
                type: 'text',
                label: keyValuePair.key,
                placeholder: '',
                autocomplete: '',
                ariaLabel: keyValuePair.valueElement.getAttribute('aria-label') || '',
              });
            } else {
              // 普通文本元素
              fields.push({
                element: element as unknown as FormElement,
                tagName: element.tagName.toLowerCase(),
                id: element.id || '',
                name: element.getAttribute('name') || '',
                type: 'text',
                label: text,
                placeholder: '',
                autocomplete: '',
                ariaLabel: element.getAttribute('aria-label') || '',
              });
            }
          }
        }
      });
    });

    return fields;
  }

  private extractTableFields(fields: FormField[]): void {
    // 查找所有表格
    const tables = document.querySelectorAll('table');
    tables.forEach((table) => {
      // 查找所有行
      const rows = table.querySelectorAll('tr');
      rows.forEach((row) => {
        // 查找所有单元格
        const cells = row.querySelectorAll('td, th');
        if (cells.length >= 2) {
          // 第一个单元格作为标签，第二个单元格作为值
          const labelCell = cells[0] as HTMLElement;
          const valueCell = cells[1] as HTMLElement;
          
          const labelText = labelCell.textContent?.trim() || '';
          const valueText = valueCell.textContent?.trim() || '';
          
          if (labelText && valueText) {
            // 移除标签中的冒号
            const cleanLabel = labelText.replace(/[：:]$/, '').trim();
            
            fields.push({
              element: valueCell as unknown as FormElement,
              tagName: valueCell.tagName.toLowerCase(),
              id: valueCell.id || '',
              name: valueCell.getAttribute('name') || '',
              type: 'text',
              label: cleanLabel,
              placeholder: '',
              autocomplete: '',
              ariaLabel: valueCell.getAttribute('aria-label') || '',
            });
          }
        }
      });
    });
  }

  private extractKeyValuePair(element: HTMLElement): { key: string; valueElement: HTMLElement } | null {
    // 检查元素是否包含冒号，可能是键值对
    const text = element.textContent?.trim() || '';
    const colonIndex = text.indexOf(':');
    
    if (colonIndex > -1) {
      const key = text.substring(0, colonIndex).trim();
      // 查找下一个兄弟元素作为值
      let nextSibling = element.nextElementSibling;
      while (nextSibling) {
        if (nextSibling instanceof HTMLElement && this.isVisible(nextSibling)) {
          const valueText = nextSibling.textContent?.trim() || '';
          if (valueText) {
            return { key, valueElement: nextSibling };
          }
        }
        nextSibling = nextSibling.nextElementSibling;
      }
    }
    
    return null;
  }

  private extractFieldInfo(element: FormElement): FormField {
    const label = this.findLabel(element);
    const id = element.id || '';
    const name = element.name || '';
    const type = element.type || 'text';
    const placeholder = (element as HTMLInputElement).placeholder || '';
    const autocomplete = element.getAttribute('autocomplete') || '';
    const ariaLabel = element.getAttribute('aria-label') || '';

    return {
      element,
      tagName: element.tagName.toLowerCase(),
      id,
      name,
      type,
      label: label?.textContent?.trim() || '',
      placeholder,
      autocomplete,
      ariaLabel,
    };
  }

  private findLabel(element: HTMLElement): HTMLLabelElement | null {
    if (element.id) {
      const label = document.querySelector(`label[for="${element.id}"]`);
      if (label) return label as HTMLLabelElement;
    }
    return element.closest('label');
  }

  private isVisible(element: HTMLElement): boolean {
    const style = window.getComputedStyle(element);
    return (
      style.display !== 'none' &&
      style.visibility !== 'hidden' &&
      style.opacity !== '0' &&
      element.offsetParent !== null
    );
  }

  private isIgnored(element: FormElement): boolean {
    const ignoredTypes = ['submit', 'reset', 'button', 'hidden', 'file'];
    const ignoredClasses = ['captcha', 'verify', 'code'];

    if (ignoredTypes.includes(element.type)) return true;
    if (ignoredClasses.some((cls) => element.className.includes(cls))) return true;
    const inputEl = element as HTMLInputElement;
    if (inputEl.readOnly) return true;

    return false;
  }

  matchFields(fields: FormField[], resume: Resume): FieldMapping[] {
    const mappings: FieldMapping[] = [];

    // 优先使用传统方法进行字段匹配，确保填充速度
    for (const field of fields) {
      const match = this.findBestMatch(field, resume);
      if (match) {
        mappings.push({
          field,
          resumeField: match.fieldPath,
          confidence: match.confidence,
        });
      }
    }

    return mappings.sort((a, b) => b.confidence - a.confidence);
  }

  async aiValidateMappings(fields: FormField[], mappings: FieldMapping[], settings: any): Promise<FieldMapping[]> {
    try {
      // 构造AI请求，包含当前映射和字段信息
      const fieldsInfo = fields.map(field => ({
        id: field.id,
        name: field.name,
        type: field.type,
        label: field.label,
        placeholder: field.placeholder,
        ariaLabel: field.ariaLabel,
        autocomplete: field.autocomplete,
        tagName: field.tagName
      }));

      const currentMappings = mappings.map((mapping) => ({
        fieldIndex: fields.indexOf(mapping.field),
        resumeField: mapping.resumeField.replace(/^basicInfo\.|education\.0\.|workExperience\.0\.|projects\.0\.|languageSkills\.0\.|certificates\.0\.|trainingExperience\.0\.|others\./, ''),
        confidence: mapping.confidence
      }));

      const prompt = `请校验以下表单字段映射是否正确，并修正错误的映射。

表单字段信息：
${JSON.stringify(fieldsInfo, null, 2)}

当前字段映射：
${JSON.stringify(currentMappings, null, 2)}

需要映射到的简历字段：
- name: 姓名
- gender: 性别
- age: 年龄
- dateOfBirth: 出生日期
- workYears: 工作年限
- email: 邮箱
- phone: 手机号
- city: 所在城市
- hometownCity: 籍贯
- idNumber: 身份证号
- contactAddress: 联系地址
- livingAddress: 现居住地址
- registeredResidence: 户籍所在地
- maritalStatus: 婚姻状况
- politicalStatus: 政治面貌
- ethnicity: 民族
- height: 身高
- weight: 体重
- healthStatus: 健康状况
- emergencyContact: 紧急联系人
- emergencyPhone: 紧急联系电话

请返回修正后的映射数组，每个元素包含：
- fieldIndex: 字段在输入数组中的索引
- resumeField: 映射到的简历字段名
- confidence: 匹配置信度（0-1之间）

重要要求：
1. 仔细分析每个字段的所有信息，包括标签、占位符、类型等
2. 特别注意身份证号字段，通常有18位长度限制
3. 特别注意手机号字段，通常有11位长度限制
4. 特别注意邮箱字段，通常有email类型
5. 只修正明显错误的映射，不要随意更改正确的映射
6. 对于不确定的映射，保持原映射不变

请返回标准的JSON格式，不要包含任何解释性文字，直接返回JSON数组。`;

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
          max_tokens: 2000,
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
      const jsonMatch = aiResponse.match(/\[\s*\{[\s\S]*\}\s*\]/);
      if (!jsonMatch) {
        throw new Error('AI返回格式错误，无法解析JSON');
      }

      const aiMappings = JSON.parse(jsonMatch[0]);
      const updatedMappings: FieldMapping[] = [];

      // 转换AI返回的映射为FieldMapping格式
      for (const mapping of aiMappings) {
        const field = fields[mapping.fieldIndex];
        if (field) {
          updatedMappings.push({
            field,
            resumeField: this.getFieldPath(mapping.resumeField),
            confidence: mapping.confidence,
          });
        }
      }

      return updatedMappings;
    } catch (error) {
      console.error('AI validation error:', error);
      // 如果AI校验失败，返回原始映射
      return mappings;
    }
  }



  private findBestMatch(
    field: FormField,
    _resume: Resume
  ): { fieldPath: string; confidence: number } | null {
    const searchTexts = [
      field.id,
      field.name,
      field.label,
      field.placeholder,
      field.ariaLabel,
      field.autocomplete,
    ]
      .filter(Boolean)
      .map((s) => {
        // 清理文本，移除常见的前缀和后缀
        let cleaned = s.toLowerCase();
        // 移除"请输入"、"请填写"等前缀
        cleaned = cleaned.replace(/^请输入|^请填写|^请选择|^请输入\s*/g, '');
        // 移除末尾的冒号和空格
        cleaned = cleaned.replace(/[：:]$/g, '').trim();
        return cleaned;
      });

    let bestMatch: { fieldPath: string; confidence: number } | null = null;
    let highestConfidence = 0;

    for (const [resumeField, keywords] of Object.entries(FIELD_MAPPING_RULES)) {
      for (const keyword of keywords) {
        const keywordLower = keyword.toLowerCase();
        for (const searchText of searchTexts) {
          if (searchText.includes(keywordLower)) {
            const confidence = this.calculateConfidence(keywordLower, searchText);
            
            // 考虑字段特征进行额外的置信度调整
            const adjustedConfidence = this.adjustConfidenceByField特征(field, resumeField, confidence);
            
            if (adjustedConfidence > highestConfidence) {
              highestConfidence = adjustedConfidence;
              bestMatch = {
                fieldPath: this.getFieldPath(resumeField),
                confidence: adjustedConfidence,
              };
            }
          }
        }
      }
    }

    return bestMatch;
  }

  private adjustConfidenceByField特征(field: FormField, resumeField: string, confidence: number): number {
    let adjustedConfidence = confidence;
    
    // 基于字段类型和特征调整置信度
    switch (resumeField) {
      case 'idNumber':
        // 身份证号输入框通常有特定的长度限制或模式
        if (field.type === 'text' || field.type === 'number') {
          // 检查输入框是否有长度限制（通常18位）
          const maxLength = field.element.getAttribute('maxlength');
          if (maxLength === '18') {
            adjustedConfidence += 0.3;
          }
          // 检查是否有身份证号相关的pattern
          const pattern = field.element.getAttribute('pattern');
          if (pattern && (pattern.includes('\\d{17}[\\dXx]') || pattern.includes('18'))) {
            adjustedConfidence += 0.3;
          }
        }
        break;
        
      case 'phone':
        // 手机号输入框通常有长度限制或特定类型
        if (field.type === 'tel' || field.type === 'number') {
          const maxLength = field.element.getAttribute('maxlength');
          if (maxLength === '11') {
            adjustedConfidence += 0.3;
          }
        }
        break;
        
      case 'email':
        // 邮箱输入框通常有特定类型
        if (field.type === 'email') {
          adjustedConfidence += 0.4;
        }
        break;
        
      case 'name':
        // 姓名输入框通常是普通文本框
        if (field.type === 'text' && !field.element.getAttribute('maxlength')) {
          adjustedConfidence += 0.2;
        }
        break;
    }
    
    return Math.min(adjustedConfidence, 1.0);
  }

  private getFieldPath(resumeField: string): string {
    const pathMap: Record<string, string> = {
      name: 'basicInfo.name',
      email: 'basicInfo.email',
      phone: 'basicInfo.phone',
      gender: 'basicInfo.gender',
      age: 'basicInfo.age',
      dateOfBirth: 'basicInfo.dateOfBirth',
      workYears: 'basicInfo.workYears',
      city: 'basicInfo.city',
      hometownCity: 'basicInfo.hometownCity',
      photo: 'basicInfo.photo',
      maritalStatus: 'basicInfo.maritalStatus',
      politicalStatus: 'basicInfo.politicalStatus',
      ethnicity: 'basicInfo.ethnicity',
      height: 'basicInfo.height',
      weight: 'basicInfo.weight',
      idNumber: 'basicInfo.idNumber',
      contactAddress: 'basicInfo.contactAddress',
      healthStatus: 'basicInfo.healthStatus',
      emergencyContact: 'basicInfo.emergencyContact',
      emergencyPhone: 'basicInfo.emergencyPhone',
      partyJoinDate: 'basicInfo.partyJoinDate',
      professionalTitle: 'basicInfo.professionalTitle',
      povertyCertificate: 'basicInfo.povertyCertificate',
      registeredResidence: 'basicInfo.registeredResidence',
      livingAddress: 'basicInfo.livingAddress',
      expectedSalary: 'basicInfo.expectedSalary',
      school: 'education.0.school',
      degree: 'education.0.degree',
      major: 'education.0.major',
      educationType: 'education.0.educationType',
      degreeType: 'education.0.degreeType',
      studyForm: 'education.0.studyForm',
      admissionPath: 'education.0.admissionPath',
      technicalTitle: 'education.0.technicalTitle',
      professionalExpertise: 'education.0.professionalExpertise',
      company: 'workExperience.0.company',
      position: 'workExperience.0.position',
      description: 'workExperience.0.description',
      reasonForLeaving: 'workExperience.0.reasonForLeaving',
      isCurrentJob: 'workExperience.0.isCurrentJob',
      startDate: 'workExperience.0.startDate',
      endDate: 'workExperience.0.endDate',
      role: 'projects.0.role',
      techStack: 'projects.0.techStack',
      url: 'projects.0.url',
      language: 'languageSkills.0.language',
      level: 'languageSkills.0.level',
      issueDate: 'certificates.0.issueDate',
      issuer: 'certificates.0.issuer',
      organization: 'trainingExperience.0.organization',
      selfIntroduction: 'others.selfIntroduction',
      awards: 'others.awards',
      hobbies: 'others.hobbies',
      references: 'others.references',
      keyAchievements: 'others.keyAchievements',
      rewardsAndPunishments: 'others.rewardsAndPunishments',
      interestsAndSpecialties: 'others.interestsAndSpecialties',
      hasMilitaryService: 'others.hasMilitaryService',
      pendingMatters: 'others.pendingMatters',
      familyMembers: 'others.familyMembers',
      otherIllnesses: 'others.otherIllnesses',
    };
    return pathMap[resumeField] || resumeField;
  }

  private calculateConfidence(keyword: string, searchText: string): number {
    if (searchText === keyword) return 1.0;
    if (searchText.startsWith(keyword)) return 0.9;
    if (searchText.includes(keyword)) return 0.7;
    return 0.5;
  }
}

class AutoFiller {
  private fillers: Record<string, (element: FormElement, value: unknown) => Promise<void>> = {
    text: this.fillText.bind(this),
    email: this.fillText.bind(this),
    tel: this.fillText.bind(this),
    number: this.fillText.bind(this),
    password: this.fillText.bind(this),
    search: this.fillText.bind(this),
    url: this.fillText.bind(this),
    'select-one': this.fillSelect.bind(this),
    radio: this.fillRadio.bind(this),
    checkbox: this.fillCheckbox.bind(this),
    textarea: this.fillTextarea.bind(this),
    date: this.fillDate.bind(this),
  };

  async fill(mappings: FieldMapping[], resume: Resume): Promise<FillResult[]> {
    const results: FillResult[] = [];

    for (const mapping of mappings) {
      try {
        const value = this.getValue(mapping.resumeField, resume);
        if (value !== undefined && value !== null && value !== '') {
          await this.fillField(mapping.field.element, value);
          results.push({
            element: mapping.field.name || mapping.field.id || mapping.field.tagName,
            success: true,
          });
        }
      } catch (error) {
        results.push({
          element: mapping.field.name || mapping.field.id || mapping.field.tagName,
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error',
        });
      }
    }

    return results;
  }

  private getValue(fieldPath: string, resume: Resume): unknown {
    const parts = fieldPath.split('.');
    let value: unknown = resume;

    for (const part of parts) {
      if (value && typeof value === 'object' && part in value) {
        value = (value as Record<string, unknown>)[part];
      } else {
        return undefined;
      }
    }

    if (value && typeof value === 'object' && 'min' in value && 'max' in value) {
      const salary = value as { min: number; max: number; currency: string };
      if (salary.min && salary.max) {
        return `${salary.min}-${salary.max}${salary.currency}`;
      }
    }

    if (Array.isArray(value) && value.length > 0) {
      return value[0];
    }

    return value;
  }

  private async fillField(element: FormElement, value: unknown): Promise<void> {
    const type = element.type || 'text';
    const filler = this.fillers[type] || this.fillers.text;
    await filler(element, value);
  }

  private async fillText(element: FormElement, value: unknown): Promise<void> {
    const input = element as HTMLInputElement;
    input.focus();
    input.value = '';
    input.dispatchEvent(new Event('focus', { bubbles: true }));
    input.value = String(value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('blur', { bubbles: true }));
  }

  private async fillSelect(element: FormElement, value: unknown): Promise<void> {
    const select = element as HTMLSelectElement;
    const valueStr = String(value).toLowerCase();
    const options = Array.from(select.options);

    for (let i = 0; i < options.length; i++) {
      const option = options[i];
      if (
        option.value.toLowerCase().includes(valueStr) ||
        option.text.toLowerCase().includes(valueStr)
      ) {
        select.value = option.value;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        return;
      }
    }
  }

  private async fillRadio(element: FormElement, value: unknown): Promise<void> {
    const input = element as HTMLInputElement;
    const valueStr = String(value).toLowerCase();
    if (
      input.value.toLowerCase() === valueStr ||
      (input as HTMLInputElement).dataset.label?.toLowerCase() === valueStr
    ) {
      input.click();
    }
  }

  private async fillCheckbox(element: FormElement, value: unknown): Promise<void> {
    const input = element as HTMLInputElement;
    const shouldCheck =
      value === true ||
      value === 'true' ||
      value === '1' ||
      value === 'yes';
    if (input.checked !== shouldCheck) {
      input.click();
    }
  }

  private async fillTextarea(element: FormElement, value: unknown): Promise<void> {
    const textarea = element as HTMLTextAreaElement;
    textarea.focus();
    textarea.value = '';
    textarea.dispatchEvent(new Event('focus', { bubbles: true }));
    textarea.value = String(value);
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
    textarea.dispatchEvent(new Event('blur', { bubbles: true }));
  }

  private async fillDate(element: FormElement, value: unknown): Promise<void> {
    const input = element as HTMLInputElement;
    if (value instanceof Date) {
      input.value = value.toISOString().split('T')[0];
    } else if (typeof value === 'string') {
      const date = new Date(value);
      if (!isNaN(date.getTime())) {
        input.value = date.toISOString().split('T')[0];
      } else {
        input.value = value;
      }
    }
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

class FormExtractor {
  private extractors: Record<string, (element: FormElement) => unknown> = {
    text: this.extractText.bind(this),
    email: this.extractText.bind(this),
    tel: this.extractText.bind(this),
    number: this.extractNumber.bind(this),
    password: this.extractText.bind(this),
    search: this.extractText.bind(this),
    url: this.extractText.bind(this),
    'select-one': this.extractSelect.bind(this),
    radio: this.extractRadio.bind(this),
    checkbox: this.extractCheckbox.bind(this),
    textarea: this.extractText.bind(this),
    date: this.extractText.bind(this),
  };

  extract(fields: FormField[]): Partial<Resume> {
    const resume: Partial<Resume> = {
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
        otherIllnesses: '',
      },
    };

    for (const field of fields) {
      const value = this.extractField(field);
      if (value !== undefined && value !== null && value !== '') {
        this.mapValueToResume(resume, field, value);
      }
    }

    return resume;
  }

  private extractField(field: FormField): unknown {
    const type = field.type || 'text';
    const extractor = this.extractors[type] || this.extractors.text;
    return extractor(field.element);
  }

  private extractText(element: FormElement): string {
    if (element.tagName.toLowerCase() === 'textarea') {
      return (element as HTMLTextAreaElement).value.trim();
    } else if (element.tagName.toLowerCase() === 'input') {
      return (element as HTMLInputElement).value.trim();
    } else {
      // 处理文本元素，尝试提取值而不是标签
      let text = element.textContent?.trim() || '';
      // 移除常见的标签后缀，如"："、":"等
      text = text.replace(/[：:]$/, '').trim();
      // 如果是标签元素，尝试找到其对应的兄弟元素或子元素获取值
      if (this.isLabelElement(element)) {
        const valueElement = this.findValueElementForLabel(element);
        if (valueElement) {
          return this.extractText(valueElement);
        }
      }
      return text;
    }
  }

  private isLabelElement(element: FormElement): boolean {
    const labelTexts = ['姓名', '性别', '年龄', '出生日期', '工作年限', '邮箱', '手机', '所在城市', '籍贯', '身份证号', '联系地址', '现居住地址', '户籍所在地', '婚姻状况', '政治面貌', '民族', '身高', '体重', '健康状况', '紧急联系人', '紧急联系电话'];
    const text = element.textContent?.trim() || '';
    // 只有当文本以标签文本开头且包含冒号时，才认为是标签元素
    return labelTexts.some(label => text.startsWith(label) && (text.includes(':') || text.includes('：')));
  }

  private findValueElementForLabel(labelElement: FormElement): FormElement | null {
    // 查找兄弟元素
    let nextSibling = labelElement.nextElementSibling;
    while (nextSibling) {
      if (this.isValueElement(nextSibling)) {
        return nextSibling as FormElement;
      }
      nextSibling = nextSibling.nextElementSibling;
    }
    
    // 查找父元素的子元素
    const parent = labelElement.parentElement;
    if (parent) {
      const children = Array.from(parent.children);
      const labelIndex = children.indexOf(labelElement as HTMLElement);
      for (let i = labelIndex + 1; i < children.length; i++) {
        if (this.isValueElement(children[i])) {
          return children[i] as FormElement;
        }
      }
    }
    
    return null;
  }

  private isValueElement(element: Element): boolean {
    const valueTags = ['input', 'select', 'textarea', 'div', 'span', 'p'];
    return valueTags.includes(element.tagName.toLowerCase());
  }

  private extractNumber(element: FormElement): number {
    let value = '';
    if (element.tagName.toLowerCase() === 'input') {
      value = (element as HTMLInputElement).value.trim();
    } else {
      value = element.textContent?.trim() || '';
    }
    return value ? parseInt(value, 10) : 0;
  }

  private extractSelect(element: FormElement): string {
    const select = element as HTMLSelectElement;
    const selectedOption = select.options[select.selectedIndex];
    return selectedOption ? selectedOption.text.trim() : '';
  }

  private extractRadio(element: FormElement): string | undefined {
    const input = element as HTMLInputElement;
    if (input.checked) {
      return input.value.trim();
    }
    return undefined;
  }

  private extractCheckbox(element: FormElement): boolean {
    return (element as HTMLInputElement).checked;
  }

  private getFieldPath(resumeField: string): string {
    const pathMap: Record<string, string> = {
      name: 'basicInfo.name',
      email: 'basicInfo.email',
      phone: 'basicInfo.phone',
      gender: 'basicInfo.gender',
      age: 'basicInfo.age',
      dateOfBirth: 'basicInfo.dateOfBirth',
      workYears: 'basicInfo.workYears',
      city: 'basicInfo.city',
      hometownCity: 'basicInfo.hometownCity',
      photo: 'basicInfo.photo',
      maritalStatus: 'basicInfo.maritalStatus',
      politicalStatus: 'basicInfo.politicalStatus',
      ethnicity: 'basicInfo.ethnicity',
      height: 'basicInfo.height',
      weight: 'basicInfo.weight',
      idNumber: 'basicInfo.idNumber',
      contactAddress: 'basicInfo.contactAddress',
      healthStatus: 'basicInfo.healthStatus',
      emergencyContact: 'basicInfo.emergencyContact',
      emergencyPhone: 'basicInfo.emergencyPhone',
      partyJoinDate: 'basicInfo.partyJoinDate',
      professionalTitle: 'basicInfo.professionalTitle',
      povertyCertificate: 'basicInfo.povertyCertificate',
      registeredResidence: 'basicInfo.registeredResidence',
      livingAddress: 'basicInfo.livingAddress',
      expectedSalary: 'basicInfo.expectedSalary',
      school: 'education.0.school',
      degree: 'education.0.degree',
      major: 'education.0.major',
      educationType: 'education.0.educationType',
      degreeType: 'education.0.degreeType',
      studyForm: 'education.0.studyForm',
      admissionPath: 'education.0.admissionPath',
      technicalTitle: 'education.0.technicalTitle',
      professionalExpertise: 'education.0.professionalExpertise',
      company: 'workExperience.0.company',
      position: 'workExperience.0.position',
      description: 'workExperience.0.description',
      reasonForLeaving: 'workExperience.0.reasonForLeaving',
      isCurrentJob: 'workExperience.0.isCurrentJob',
      startDate: 'workExperience.0.startDate',
      endDate: 'workExperience.0.endDate',
      role: 'projects.0.role',
      techStack: 'projects.0.techStack',
      url: 'projects.0.url',
      language: 'languageSkills.0.language',
      level: 'languageSkills.0.level',
      issueDate: 'certificates.0.issueDate',
      issuer: 'certificates.0.issuer',
      organization: 'trainingExperience.0.organization',
      selfIntroduction: 'others.selfIntroduction',
      awards: 'others.awards',
      hobbies: 'others.hobbies',
      references: 'others.references',
      keyAchievements: 'others.keyAchievements',
      rewardsAndPunishments: 'others.rewardsAndPunishments',
      interestsAndSpecialties: 'others.interestsAndSpecialties',
      hasMilitaryService: 'others.hasMilitaryService',
      pendingMatters: 'others.pendingMatters',
      familyMembers: 'others.familyMembers',
      otherIllnesses: 'others.otherIllnesses',
    };
    return pathMap[resumeField] || resumeField;
  }

  private mapValueToResume(resume: Partial<Resume>, field: FormField, value: unknown): void {
    // 过滤无用数据
    if (!this.isValidValue(value)) {
      return;
    }

    const searchTexts = [
      field.id,
      field.name,
      field.label,
      field.placeholder,
      field.ariaLabel,
      field.autocomplete,
    ]
      .filter(Boolean)
      .map((s) => s.toLowerCase());

    // 尝试匹配预定义字段
    for (const [resumeField, keywords] of Object.entries(FIELD_MAPPING_RULES)) {
      for (const keyword of keywords) {
        const keywordLower = keyword.toLowerCase();
        for (const searchText of searchTexts) {
          if (searchText.includes(keywordLower)) {
            const fieldPath = this.getFieldPath(resumeField);
            this.setFieldValue(resume, fieldPath, value);
            return;
          }
        }
      }
    }

    // 如果没有匹配到预定义字段，将其作为动态字段添加到basicInfo中
    if (field.label && value && value !== '') {
      if (!resume.basicInfo) {
        resume.basicInfo = {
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
        };
      }
      // 将字段名转换为驼峰命名
      const camelCaseKey = this.toCamelCase(field.label);
      resume.basicInfo[camelCaseKey] = value;
    }
  }

  private isValidValue(value: unknown): boolean {
    if (value === undefined || value === null || value === '') {
      return false;
    }

    const valueStr = String(value).trim();
    
    // 过滤纯数字（可能是时间戳、ID等）
    if (/^\d+$/.test(valueStr) && valueStr.length > 4) {
      return false;
    }
    
    // 过滤看起来像时间戳的数字
    if (/^\d{10,}$/.test(valueStr)) {
      return false;
    }
    
    // 过滤系统信息和版权信息
    const systemTexts = ['WinTalent', '招聘管理系统', '大易科技', '©', '版权', '系统'];
    if (systemTexts.some(text => valueStr.includes(text))) {
      return false;
    }
    
    // 过滤太短的无意义文本
    if (valueStr.length < 2) {
      return false;
    }
    
    return true;
  }

  private toCamelCase(str: string): string {
    return str
      .replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, ' ')
      .split(' ')
      .map((word, index) => {
        if (index === 0) {
          return word.toLowerCase();
        }
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      })
      .join('');
  }

  private setFieldValue(resume: Partial<Resume>, fieldPath: string, value: unknown): void {
    const parts = fieldPath.split('.');
    let obj: any = resume;

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      
      if (i === parts.length - 1) {
        obj[part] = value;
      } else {
        if (!obj[part]) {
          obj[part] = isNaN(parseInt(parts[i + 1], 10)) ? {} : [];
        }
        if (Array.isArray(obj[part]) && !isNaN(parseInt(parts[i + 1], 10))) {
          const index = parseInt(parts[i + 1], 10);
          if (!obj[part][index]) {
            obj[part][index] = {};
          }
          obj = obj[part][index];
          i++;
        } else {
          obj = obj[part];
        }
      }
    }
  }
}

const recognizer = new FormRecognizer();
const filler = new AutoFiller();

const extractor = new FormExtractor();

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.action === 'autoFill') {
    const { resume, useAi, settings } = message;
    handleAutoFill(resume as Resume, useAi, settings)
      .then((results) => sendResponse({ success: true, results }))
      .catch((error) =>
        sendResponse({ success: false, error: error.message })
      );
    return true;
  }

  if (message.action === 'recognizeForm') {
    const fields = recognizer.recognize();
    sendResponse({ success: true, fields });
    return true;
  }

  if (message.action === 'extractResume') {
    const { useAi, settings } = message.payload || { useAi: false, settings: null };
    
    // 先使用传统方法提取
    const fields = recognizer.recognize();
    let extractedResume = extractor.extract(fields);
    
    if (useAi && settings) {
      // 使用AI进行补充和修正
      handleAiExtract(settings, extractedResume).then((aiResume) => {
        // 合并传统提取和AI提取的结果
        const mergedResume = mergeResumes(extractedResume, aiResume);
        sendResponse({ success: true, resume: mergedResume, error: '使用混合方法提取' });
      }).catch((error) => {
        console.error('AI extraction error:', error);
        // 如果AI提取失败，使用传统提取的结果
        sendResponse({ success: true, resume: extractedResume, error: 'AI提取失败，使用传统提取' });
      });
    } else {
      // 只使用传统提取
      sendResponse({ success: true, resume: extractedResume, error: useAi ? '未配置AI API，使用传统提取' : undefined });
    }
    return true;
  }
});

async function handleAiExtract(settings: any, traditionalResume: Partial<Resume>): Promise<Partial<Resume>> {
  // 获取页面的HTML内容
  const pageContent = document.body.innerText;
  
  // 构造AI请求，包含传统提取的结果
  const prompt = `请从以下页面内容中提取简历信息，并按照指定的JSON格式返回。\n\n已通过传统方法提取的信息如下：\n${JSON.stringify(traditionalResume, null, 2)}\n\n请基于页面内容和已提取的信息，进行补充和修正，确保信息的准确性和完整性。\n\n重要要求：\n1. 只提取与简历相关的信息，忽略无关的系统信息、页面版权信息等\n2. 过滤掉杂乱的数字、代码、时间戳等无意义的数据\n3. 确保提取的信息是真实的简历内容，不是系统生成的噪声数据\n4. 对于不确定的信息，宁可不提取也不要添加错误信息\n\n页面内容：\n${pageContent}\n\n请提取以下字段：\n- 姓名 (name)\n- 性别 (gender)\n- 年龄 (age)\n- 出生日期 (dateOfBirth)\n- 工作年限 (workYears)\n- 邮箱 (email)\n- 手机号 (phone)\n- 所在城市 (city)\n- 籍贯 (hometownCity)\n- 身份证号 (idNumber)\n- 联系地址 (contactAddress)\n- 现居住地址 (livingAddress)\n- 户籍所在地 (registeredResidence)\n- 婚姻状况 (maritalStatus)\n- 政治面貌 (politicalStatus)\n- 民族 (ethnicity)\n- 身高 (height)\n- 体重 (weight)\n- 健康状况 (healthStatus)\n- 紧急联系人 (emergencyContact)\n- 紧急联系电话 (emergencyPhone)\n- 教育经历 (education)\n- 工作经历 (workExperience)\n- 项目经验 (projects)\n- 技能 (skills)\n- 语言技能 (languageSkills)\n- 证书 (certificates)\n- 自我评价 (selfIntroduction)\n\n请返回标准的JSON格式，不要包含任何解释性文字，直接返回JSON对象。`;
  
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
      max_tokens: 2000,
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
  
  // 提取JSON部分
  const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('AI返回格式错误，无法解析JSON');
  }
  
  try {
    const extractedData = JSON.parse(jsonMatch[0]);
    return extractedData;
  } catch (error) {
    throw new Error('解析AI返回的JSON失败');
  }
}

function mergeResumes(traditionalResume: Partial<Resume>, aiResume: Partial<Resume>): Partial<Resume> {
  // 合并基本信息
  const mergedBasicInfo = {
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
    ...(traditionalResume.basicInfo || {}),
    ...(aiResume.basicInfo || {}),
  };
  
  // 合并教育经历
  const mergedEducation = aiResume.education || traditionalResume.education || [];
  
  // 合并工作经历
  const mergedWorkExperience = aiResume.workExperience || traditionalResume.workExperience || [];
  
  // 合并项目经验
  const mergedProjects = aiResume.projects || traditionalResume.projects || [];
  
  // 合并技能
  const mergedSkills = aiResume.skills || traditionalResume.skills || [];
  
  // 合并语言技能
  const mergedLanguageSkills = aiResume.languageSkills || traditionalResume.languageSkills || [];
  
  // 合并证书
  const mergedCertificates = aiResume.certificates || traditionalResume.certificates || [];
  
  // 合并其他信息
  const mergedOthers = {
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
    ...(traditionalResume.others || {}),
    ...(aiResume.others || {}),
  };
  
  return {
    basicInfo: mergedBasicInfo,
    education: mergedEducation,
    workExperience: mergedWorkExperience,
    projects: mergedProjects,
    skills: mergedSkills,
    languageSkills: mergedLanguageSkills,
    certificates: mergedCertificates,
    others: mergedOthers,
  };
}

async function handleAutoFill(resume?: Resume, useAi = false, settings = null): Promise<FillResult[]> {
  console.log('Starting auto fill...');

  const fields = recognizer.recognize();
  if (fields.length === 0) {
    console.log('No form fields found on this page');
    return [];
  }

  if (!resume) {
    const defaultResume = await chrome.runtime.sendMessage({
      action: 'getDefaultResume',
    });
    resume = defaultResume.data as Resume | undefined;
  }

  if (!resume) {
    throw new Error('No resume found. Please configure your resume first.');
  }

  // 优先使用传统方法进行字段匹配，确保填充速度
  const mappings = recognizer.matchFields(fields, resume);
  console.log(`Matched ${mappings.length} fields`);

  // 立即填充表单
  const results = await filler.fill(mappings, resume);
  console.log(`Fill completed: ${results.filter((r) => r.success).length} success, ${results.filter((r) => !r.success).length} failed`);

  // 后台运行AI校验
  if (useAi && settings) {
    recognizer.aiValidateMappings(fields, mappings, settings).then((updatedMappings) => {
      // 检查是否有映射被修正
      const hasChanges = updatedMappings.some((updated, index) => {
        return updated.resumeField !== mappings[index].resumeField;
      });

      if (hasChanges) {
        console.log('AI validation found changes, updating mappings...');
        // 重新填充修正后的字段
        filler.fill(updatedMappings, resume).then((updatedResults) => {
          console.log(`AI validation fill completed: ${updatedResults.filter((r) => r.success).length} success`);
        });
      }
    }).catch((error) => {
      console.error('AI validation failed:', error);
    });
  }

  return results;
}

export {};
