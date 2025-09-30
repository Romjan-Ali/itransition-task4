import { Morty } from './morty-interface.js';

export class ClassicMorty extends Morty {
    async askForRandomNumber(rangeMax) {
        // Classic Morty doesn't use this internally, but follows protocol
        return 0; // Return any valid number
    }
    
    selectBoxesToKeep(numBoxes, rickChoice, portalGunBox, randomIndex) {
        const allBoxes = Array.from({ length: numBoxes }, (_, i) => i);
        const boxesToKeep = [rickChoice];
        
        // If Rick was wrong, always keep the portal gun box
        if (rickChoice !== portalGunBox) {
            boxesToKeep.push(portalGunBox);
            return boxesToKeep;
        }
        
        // If Rick was right, use the random index to select which other box to keep
        const otherBoxes = allBoxes.filter(box => box !== rickChoice);
        boxesToKeep.push(otherBoxes[randomIndex]);
        
        return boxesToKeep;
    }
    
    getTheoreticalProbability(numBoxes, shouldSwitch) {
        if (shouldSwitch) {
            return (numBoxes - 1) / numBoxes;  // FIXED: was "numnumBoxes"
        } else {
            return 1 / numBoxes;
        }
    }
    
    getName() {
        return 'Classic Morty';
    }
}