import CryptoJS from 'crypto-js';
import nacl from 'tweetnacl';
import naclUtil from 'tweetnacl-util';

export class EncryptionService {
  // Symmetric encryption using AES
  static encryptData(data: any, password: string): string {
    const dataString = JSON.stringify(data);
    const encrypted = CryptoJS.AES.encrypt(dataString, password).toString();
    return encrypted;
  }

  static decryptData(encryptedData: string, password: string): any {
    try {
      const decrypted = CryptoJS.AES.decrypt(encryptedData, password);
      const dataString = decrypted.toString(CryptoJS.enc.Utf8);
      return JSON.parse(dataString);
    } catch (error) {
      throw new Error('Failed to decrypt data: Invalid password or corrupted data');
    }
  }

  // Asymmetric encryption using NaCl
  static generateKeyPair() {
    const keyPair = nacl.box.keyPair();
    return {
      publicKey: naclUtil.encodeBase64(keyPair.publicKey),
      secretKey: naclUtil.encodeBase64(keyPair.secretKey),
    };
  }

  static encryptForPublicKey(data: any, publicKey: string, secretKey: string): string {
    const dataString = JSON.stringify(data);
    const dataUint8 = naclUtil.decodeUTF8(dataString);
    const publicKeyUint8 = naclUtil.decodeBase64(publicKey);
    const secretKeyUint8 = naclUtil.decodeBase64(secretKey);
    
    const nonce = nacl.randomBytes(24);
    const encrypted = nacl.box(dataUint8, nonce, publicKeyUint8, secretKeyUint8);
    
    return naclUtil.encodeBase64(nonce) + ':' + naclUtil.encodeBase64(encrypted);
  }

  static decryptFromSecretKey(encryptedData: string, publicKey: string, secretKey: string): any {
    try {
      const [nonceB64, dataB64] = encryptedData.split(':');
      const nonce = naclUtil.decodeBase64(nonceB64);
      const encrypted = naclUtil.decodeBase64(dataB64);
      const publicKeyUint8 = naclUtil.decodeBase64(publicKey);
      const secretKeyUint8 = naclUtil.decodeBase64(secretKey);
      
      const decrypted = nacl.box.open(encrypted, nonce, publicKeyUint8, secretKeyUint8);
      if (!decrypted) {
        throw new Error('Failed to decrypt');
      }
      
      const dataString = naclUtil.encodeUTF8(decrypted);
      return JSON.parse(dataString);
    } catch (error) {
      throw new Error('Failed to decrypt data: Invalid keys or corrupted data');
    }
  }

  // Hash function for data integrity
  static hashData(data: any): string {
    const dataString = JSON.stringify(data);
    return CryptoJS.SHA256(dataString).toString();
  }

  // Generate secure random password
  static generateSecurePassword(length: number = 32): string {
    const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let password = '';
    const randomBytes = nacl.randomBytes(length);
    
    for (let i = 0; i < length; i++) {
      password += charset[randomBytes[i] % charset.length];
    }
    
    return password;
  }
}
