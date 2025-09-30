import { GameCore } from './game-core.js';
import { MortyRegistry } from './morty-registry.js';
import { ArgumentParser } from './argument-parser.js';

async function main() {
    try {
        const args = ArgumentParser.parseArgs();
        
        // Use registry instead of dynamic loading
        const morty = MortyRegistry.getMorty(args.mortyClassName || 'ClassicMorty');
        
        const game = new GameCore(args.numBoxes, morty);
        await game.run();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        console.error('Usage: node main.js <numBoxes> <mortyClassName>');
        console.error('Example: node main.js 3 ClassicMorty');
        process.exit(1);
    }
}

main().catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
});