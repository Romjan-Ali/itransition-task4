export class Morty {
    // Ask Morty for a random number (for internal use)
    async askForRandomNumber(rangeMax) {
        throw new Error('Method not implemented');
    }
    
    // Morty selects which boxes to keep (always includes Rick's choice and portal gun if wrong)
    selectBoxesToKeep(numBoxes, rickChoice, portalGunBox, randomIndex) {
        throw new Error('Method not implemented');
    }
    
    // Get theoretical probability for this Morty's strategy
    getTheoreticalProbability(numBoxes, shouldSwitch) {
        throw new Error('Method not implemented');
    }
    
    getName() {
        throw new Error('Method not implemented');
    }
}