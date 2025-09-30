import { FairRandomGenerator } from './fair-random-generator.js';
import { StatisticsCollector } from './statistics-collector.js';
import readline from 'readline';

export class GameCore {
    constructor(numBoxes, morty) {
        this.numBoxes = numBoxes;
        this.morty = morty;
        this.stats = new StatisticsCollector();
        this.randomGen = new FairRandomGenerator();
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }

    async run() {
        console.log(`Morty: Oh geez, Rick, I'm gonna hide your portal gun in one of the ${this.numBoxes} boxes, okay?`);
        
        while (true) {
            await this.playRound();
            
            if (!(await this.askPlayAgain())) {
                break;
            }
        }
        
        this.printStatistics();
        this.rl.close();
    }

    async playRound() {
        // === STEP 1: Hide portal gun with fair random ===
        const k1 = this.randomGen.generateSecretKey(1);
        const m1 = this.randomGen.generateRandomValue(this.numBoxes, 1);
        const hmac1 = this.randomGen.calculateHMAC(k1, m1, 1);
        
        console.log(`Morty: HMAC1=${hmac1}`);
        
        // Get Rick's random value r1
        const r1 = await this.getUserChoice(
            `Morty: Rick, enter your number [0,${this.numBoxes}) so you don't whine later that I cheated, alright?`,
            this.numBoxes
        );
        
        // Calculate final box for portal gun
        const portalGunBox = (m1 + r1) % this.numBoxes;
        
        console.log(`Morty: Okay, okay, I hid the gun. What's your guess [0,${this.numBoxes})?`);
        const initialGuess = await this.getUserChoice('Rick: ', this.numBoxes);
        
        // === STEP 2: Morty removes boxes ===
        const s = await this.morty.askForRandomNumber(this.numBoxes - 1);
        
        // Generate second fair random for box selection
        const k2 = this.randomGen.generateSecretKey(2);
        const m2 = this.randomGen.generateRandomValue(this.numBoxes - 1, 2);
        const hmac2 = this.randomGen.calculateHMAC(k2, m2, 2);
        
        console.log(`Morty: HMAC2=${hmac2}`);
        
        // Get Rick's second random value r2
        const r2 = await this.getUserChoice(
            `Morty: Rick, enter your number [0,${this.numBoxes - 1}), and, uh, don't say I didn't play fair, okay?`,
            this.numBoxes - 1
        );
        
        // Calculate which box Morty keeps
        const boxToKeepIndex = (m2 + r2) % (this.numBoxes - 1);
        const remainingBoxes = this.morty.selectBoxesToKeep(this.numBoxes, initialGuess, portalGunBox, boxToKeepIndex);
        
        // Show which boxes are kept
        console.log(`Morty: I'm keeping the box you chose, I mean ${initialGuess}, and the box ${remainingBoxes[1]}.`);
        
        // === STEP 3: Offer switch ===
        const switchDecision = await this.offerSwitch();
        
        // === STEP 4: Reveal secrets and determine result ===
        const finalBox = switchDecision ? remainingBoxes[1] : remainingBoxes[0];
        const won = finalBox === portalGunBox;
        
        // Reveal first random generation
        console.log(`Morty: Aww man, my 1st random value is ${m1}.`);
        console.log(`Morty: KEY1=${k1.toString('hex').toUpperCase()}`);
        console.log(`Morty: So the 1st fair number is (${r1} + ${m1}) % ${this.numBoxes} = ${portalGunBox}.`);
        
        // Reveal second random generation  
        console.log(`Morty: Aww man, my 2nd random value is ${m2}.`);
        console.log(`Morty: KEY2=${k2.toString('hex').toUpperCase()}`);
        console.log(`Morty: Uh, okay, the 2nd fair number is (${r2} + ${m2}) % ${this.numBoxes - 1} = ${boxToKeepIndex}`);
        
        console.log(`Morty: Your portal gun is in box ${portalGunBox}.`);
        console.log(`Morty: ${won ? 'Wow, you found it, Rick!' : 'Aww man, you lost, Rick. Now we gotta go on one of *my* adventures!'}`);
        
        // Update statistics
        this.stats.recordRound(won, switchDecision, this.morty, this.numBoxes);
    }

    async offerSwitch() {
        console.log('Morty: You can switch your box (enter 0), or, you know, stick with it (enter 1).');
        
        while (true) {
            try {
                const input = await this.question('Rick: ');
                const choice = parseInt(input);
                if (choice === 0 || choice === 1) {
                    return choice === 0;
                }
                console.log('Morty: Oh geez, Rick, enter 0 to switch or 1 to stay!');
            } catch (error) {
                console.log('Morty: That\'s not even a number, Rick!');
            }
        }
    }

    async getUserChoice(prompt, maxValue) {
        console.log(prompt);
        while (true) {
            try {
                const input = await this.question('Rick: ');
                const choice = parseInt(input);
                if (choice >= 0 && choice < maxValue) {
                    return choice;
                }
                console.log(`Morty: Oh geez, Rick, enter a number between 0 and ${maxValue - 1}!`);
            } catch (error) {
                console.log('Morty: That\'s not even a number, Rick!');
            }
        }
    }

    async askPlayAgain() {
        console.log('Morty: D-do you wanna play another round (y/n)?');
        while (true) {
            const response = (await this.question('Rick: ')).toLowerCase().trim();
            if (response === 'y' || response === 'yes') {
                return true;
            } else if (response === 'n' || response === 'no') {
                return false;
            }
            console.log('Morty: Oh geez, just enter \'y\' or \'n\', Rick!');
        }
    }

    question(prompt) {
        return new Promise((resolve) => {
            this.rl.question(prompt, resolve);
        });
    }

    printStatistics() {
        this.stats.printStatistics();
        console.log('\nMorty: Okay… uh, bye!');
    }
}