export class ArgumentParser {
    static parseArgs() {
        const args = process.argv.slice(2);
        
        if (args.length < 1) {
            console.error('Error: Insufficient arguments provided.');
            console.error('Usage: node main.js <numBoxes> [mortyClassName]');
            console.error('Example: node main.js 3 ClassicMorty');
            process.exit(1);
        }

        const numBoxes = parseInt(args[0]);
        const mortyClassName = args[1] || 'ClassicMorty';

        if (isNaN(numBoxes) || !Number.isInteger(numBoxes)) {
            throw new Error('Number of boxes must be a valid integer');
        }

        if (numBoxes <= 2) {
            throw new Error('Number of boxes must be greater than 2');
        }

        return {
            numBoxes,
            mortyClassName
        };
    }
}