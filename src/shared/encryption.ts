class EncryptionService {
  private algorithm = 'AES-GCM';
  private keyLength = 256;
  private ivLength = 12;
  private tagLength = 128;

  async generateKey(password: string, salt: string): Promise<CryptoKey> {
    const encoder = new TextEncoder();
    const passwordKey = await crypto.subtle.importKey(
      'raw',
      encoder.encode(password),
      'PBKDF2',
      false,
      ['deriveKey']
    );

    return crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: encoder.encode(salt),
        iterations: 100000,
        hash: 'SHA-256',
      },
      passwordKey,
      {
        name: this.algorithm,
        length: this.keyLength,
      },
      false,
      ['encrypt', 'decrypt']
    );
  }

  async encrypt(data: unknown, password: string): Promise<{ iv: number[]; encrypted: number[] }> {
    const key = await this.generateKey(password, 'resume-salt');
    const encoder = new TextEncoder();
    const iv = crypto.getRandomValues(new Uint8Array(this.ivLength));

    const encrypted = await crypto.subtle.encrypt(
      {
        name: this.algorithm,
        iv,
        tagLength: this.tagLength,
      },
      key,
      encoder.encode(JSON.stringify(data))
    );

    return {
      iv: Array.from(iv),
      encrypted: Array.from(new Uint8Array(encrypted)),
    };
  }

  async decrypt<T>(encryptedData: { iv: number[]; encrypted: number[] }, password: string): Promise<T> {
    const key = await this.generateKey(password, 'resume-salt');
    const iv = new Uint8Array(encryptedData.iv);
    const data = new Uint8Array(encryptedData.encrypted);

    const decrypted = await crypto.subtle.decrypt(
      {
        name: this.algorithm,
        iv,
        tagLength: this.tagLength,
      },
      key,
      data
    );

    const decoder = new TextDecoder();
    return JSON.parse(decoder.decode(decrypted)) as T;
  }

  simpleHash(str: string): string {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return hash.toString(16);
  }
}

const encryptionService = new EncryptionService();

export const secureStorage = {
  async saveResume(resume: unknown, password: string): Promise<void> {
    if (!password) {
      throw new Error('Password is required for encryption');
    }
    const encrypted = await encryptionService.encrypt(resume, password);
    const resumeObj = resume as { id?: number };
    localStorage.setItem(`resume_${resumeObj.id}`, JSON.stringify(encrypted));
  },

  async getResume<T>(id: number, password: string): Promise<T | null> {
    const stored = localStorage.getItem(`resume_${id}`);
    if (!stored) return null;
    try {
      return await encryptionService.decrypt<T>(JSON.parse(stored), password);
    } catch {
      return null;
    }
  },

  isPasswordSet(): boolean {
    return !!localStorage.getItem('encryption_password_hash');
  },

  setPassword(password: string): void {
    const hash = encryptionService.simpleHash(password);
    localStorage.setItem('encryption_password_hash', hash);
  },

  verifyPassword(password: string): boolean {
    const stored = localStorage.getItem('encryption_password_hash');
    if (!stored) return false;
    return encryptionService.simpleHash(password) === stored;
  },

  clearAllData(): void {
    const keys = Object.keys(localStorage).filter(k => k.startsWith('resume_'));
    keys.forEach(k => localStorage.removeItem(k));
    localStorage.removeItem('encryption_password_hash');
  },
};

export { EncryptionService };
