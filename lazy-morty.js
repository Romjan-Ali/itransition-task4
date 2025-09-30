import { Morty } from './morty-interface.js';

export class LazyMorty extends Morty {
    chooseBoxesToRemove(numBoxes, rickChoice, portalGunBox) {
        const boxesToRemove = [];
        
        for (let box = 0; box < numBoxes; box++) {
            if (box !== rickChoice && box !== portalGunBox) {
                boxesToRemove.push(box);
                if (boxesToRemove.length === numBoxes - 2) {
                    break;
                }
            }
        }
        
        return boxesToRemove;
    }
    
    finalBoxSelection(remainingBoxes, randomIndex) {
        return remainingBoxes;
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