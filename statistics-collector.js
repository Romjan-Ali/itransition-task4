import Table from 'cli-table3';

export class StatisticsCollector {
    constructor() {
        this.switchRounds = 0;
        this.stayRounds = 0;
        this.switchWins = 0;
        this.stayWins = 0;
        this.morty = null;
        this.numBoxes = 0;
    }

    recordRound(won, switched, morty, numBoxes) {
        this.morty = morty;
        this.numBoxes = numBoxes;
        
        if (switched) {
            this.switchRounds++;
            if (won) {
                this.switchWins++;
            }
        } else {
            this.stayRounds++;
            if (won) {
                this.stayWins++;
            }
        }
    }

    printStatistics() {
        const switchPEst = this.switchRounds > 0 ? (this.switchWins / this.switchRounds).toFixed(3) : '0.000';
        const stayPEst = this.stayRounds > 0 ? (this.stayWins / this.stayRounds).toFixed(3) : '0.000';

        // Get theoretical probabilities from Morty
        const switchPExact = this.morty ? this.morty.getTheoreticalProbability(this.numBoxes, true).toFixed(3) : '?';
        const stayPExact = this.morty ? this.morty.getTheoreticalProbability(this.numBoxes, false).toFixed(3) : '?';

        const table = new Table({
            head: ['Game results', 'Rick switched', 'Rick stayed'],
            style: {
                head: [],
                border: []
            }
        });

        table.push(
            ['Rounds', this.switchRounds, this.stayRounds],
            ['Wins', this.switchWins, this.stayWins],
            ['P (estimate)', switchPEst, stayPEst],
            ['P (exact)', switchPExact, stayPExact]
        );

        console.log('\n                  GAME STATS');
        console.log(table.toString());
    }
}