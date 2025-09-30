import crypto from 'crypto';

export class FairRandomGenerator {
    constructor() {
        this.secretsStore = new Map();
    }

    generateSecretKey(roundNum) {
        const key = crypto.randomBytes(32);
        if (!this.secretsStore.has(roundNum)) {
            this.secretsStore.set(roundNum, {});
        }
        const secret = this.secretsStore.get(roundNum);
        secret.key = key;
        return key;
    }

    generateRandomValue(rangeMax, roundNum) {
        const value = crypto.randomInt(0, rangeMax);
        if (!this.secretsStore.has(roundNum)) {
            this.secretsStore.set(roundNum, {});
        }
        const secret = this.secretsStore.get(roundNum);
        secret.value = value;
        return value;
    }

    calculateHMAC(key, value, roundNum) {
        const hmac = crypto.createHmac('sha3-256', key);
        hmac.update(value.toString());
        const hmacValue = hmac.digest('hex').toUpperCase();
        
        if (this.secretsStore.has(roundNum)) {
            const secret = this.secretsStore.get(roundNum);
            secret.hmac = hmacValue;
        }
        
        return hmacValue;
    }

    getSecret(roundNum) {
        return this.secretsStore.get(roundNum);
    }
}