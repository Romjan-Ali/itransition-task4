import { Morty } from './morty-interface.js';

export class LazyMorty extends Morty {
    async askForRandomNumber(rangeMax) {
        // Lazy Morty doesn't use random numbers internally
        return 0; // Just return any valid number
    }
    
    selectBoxesToKeep(numBoxes, rickChoice, portalGunBox, randomIndex) {
        const allBoxes = Array.from({ length: numBoxes }, (_, i) => i);
        const boxesToKeep = [rickChoice];
        
        // Lazy strategy: always keep the portal gun if Rick was wrong
        if (rickChoice !== portalGunBox) {
            boxesToKeep.push(portalGunBox);
            return boxesToKeep;
        }
        
        // If Rick was right, keep the lowest index box
        const otherBoxes = allBoxes.filter(box => box !== rickChoice);
        boxesToKeep.push(otherBoxes[0]); // Always pick the first one (lazy!)
        
        return boxesToKeep;
    }
    
    getTheoreticalProbability(numBoxes, shouldSwitch) {
        if (shouldSwitch) {
            return (numBoxes - 1) / numBoxes;
        } else {
            return 1 / numBoxes;
        }
    }
    
    getName() {
        return 'Lazy Morty';
    }
}