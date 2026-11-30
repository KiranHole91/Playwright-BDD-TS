import cryptoJs from 'crypto-js';

export default class CommonUtil {

    private secretKey: string;

    constructor() {
        if (process.env.SECRET_KEY) {
            this.secretKey = process.env.SECRET_KEY;
        } else {
            throw new Error("Please provide secret key while execution");
        }
    }

    /**
     * provide encrypted data using AES encryption
     * @param data
     * @returns encrypted string
     */
    public encryptData(data: string) {
        return cryptoJs.AES.encrypt(data, this.secretKey).toString();
    }

    /**
     * Decrypt data in string format using AES decryption
     * @param encryptedData
     * @returns decrypted string
     */
    public decryptData(encryptedData: string) {
        const decryptedData = cryptoJs.AES.decrypt(encryptedData, this.secretKey).toString(cryptoJs.enc.Utf8);
        if (!decryptedData) {
            throw new Error("Decryption failed: wrong secret key or invalid encrypted data");
        }
        return decryptedData;
    }
}
