class SquaresGame {
    constructor() {
        this.grid = [];
        this.letters = [];
        this.targetWords = [];
        this.foundWords = new Set();
        this.selectedCells = [];
        this.isSelecting = false;
        this.score = 0;
        this.currentTab = 'by-length';
        this.selectSound = new Audio('c1.mp3');
        this.cancelSound = new Audio('cancel.mp3');
        this.correctSound = new Audio('correct.mp3');

        this.gridElement = document.getElementById('grid');
        this.currentWordElement = document.getElementById('current-word');
        this.messageElement = document.getElementById('message');
        this.scoreElement = document.getElementById('score');
        this.wordsCountElement = document.getElementById('words-count');
        this.totalWordsElement = document.getElementById('total-words');
        this.wordsListElement = document.getElementById('words-list');
        this.lineCanvas = document.getElementById('line-canvas');
        this.winModal = document.getElementById('win-modal');
        this.finalScoreElement = document.getElementById('final-score');

        this.init();
        this.setupEventListeners();
    }

    init() {
        const puzzle = getRandomPuzzle();
        this.letters = [...puzzle.letters];
        this.targetWords = [...puzzle.words];
        this.foundWords.clear();
        this.selectedCells = [];
        this.score = 0;

        this.renderGrid();
        this.renderWordsList();
        this.updateStats();
    }

    setupEventListeners() {
        document.getElementById('new-game').addEventListener('click', () => this.init());
        document.getElementById('hint').addEventListener('click', () => this.showHint());
        document.getElementById('shuffle').addEventListener('click', () => this.shuffleGrid());
        document.getElementById('play-again').addEventListener('click', () => {
            this.winModal.classList.remove('show');
            this.init();
        });

        document.querySelectorAll('.tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
                e.target.classList.add('active');
                this.currentTab = e.target.dataset.tab;
                this.renderWordsList();
            });
        });

        document.addEventListener('mouseup', () => this.endSelection());
        document.addEventListener('touchend', () => this.endSelection());

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.cancelSelection();
            }
        });
    }

    renderGrid() {
        this.gridElement.innerHTML = '';
        this.grid = [];

        for (let i = 0; i < 16; i++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            const span = document.createElement('span');
            span.textContent = this.letters[i];
            cell.appendChild(span);
            cell.dataset.index = i;
            cell.dataset.row = Math.floor(i / 4);
            cell.dataset.col = i % 4;

            cell.addEventListener('mousedown', (e) => this.startSelection(e, i));
            cell.addEventListener('mouseenter', (e) => this.continueSelection(e, i));
            cell.addEventListener('touchstart', (e) => {
                e.preventDefault();
                this.startSelection(e, i);
            });
            cell.addEventListener('touchmove', (e) => {
                e.preventDefault();
                const touch = e.touches[0];
                const element = document.elementFromPoint(touch.clientX, touch.clientY);
                if (element && element.classList.contains('cell')) {
                    const index = parseInt(element.dataset.index);
                    this.continueSelection(e, index);
                }
            });

            this.gridElement.appendChild(cell);
            this.grid.push(cell);
        }
    }

    startSelection(e, index) {
        e.preventDefault();
        this.isSelecting = true;
        this.selectedCells = [index];
        this.playSelectSound();
        this.updateSelection();
    }

    continueSelection(e, index) {
        if (!this.isSelecting) return;
        if (this.selectedCells.includes(index)) return;

        const lastIndex = this.selectedCells[this.selectedCells.length - 1];
        if (this.isAdjacent(lastIndex, index)) {
            this.selectedCells.push(index);
            this.playSelectSound();
            this.updateSelection();
        }
    }

    playSelectSound() {
        this.selectSound.currentTime = 0;
        this.selectSound.play().catch(() => {});
    }

    playCancelSound() {
        this.cancelSound.currentTime = 0;
        this.cancelSound.play().catch(() => {});
    }

    playCorrectSound() {
        this.correctSound.currentTime = 0;
        this.correctSound.play().catch(() => {});
    }

    endSelection() {
        if (!this.isSelecting) return;
        this.isSelecting = false;

        const word = this.getSelectedWord();
        this.checkWord(word);
        this.clearSelection();
    }

    cancelSelection() {
        this.isSelecting = false;
        this.clearSelection();
    }

    isAdjacent(index1, index2) {
        const row1 = Math.floor(index1 / 4);
        const col1 = index1 % 4;
        const row2 = Math.floor(index2 / 4);
        const col2 = index2 % 4;

        const rowDiff = Math.abs(row1 - row2);
        const colDiff = Math.abs(col1 - col2);

        return rowDiff <= 1 && colDiff <= 1 && !(rowDiff === 0 && colDiff === 0);
    }

    updateSelection() {
        this.grid.forEach((cell, i) => {
            cell.classList.toggle('selected', this.selectedCells.includes(i));
        });

        this.currentWordElement.textContent = this.getSelectedWord();
        this.drawLines();
    }

    clearSelection() {
        this.selectedCells = [];
        this.grid.forEach(cell => {
            cell.classList.remove('selected', 'valid', 'invalid');
        });
        this.currentWordElement.textContent = '';
        this.lineCanvas.innerHTML = '';
    }

    getSelectedWord() {
        return this.selectedCells.map(i => this.letters[i]).join('');
    }

    drawLines() {
        this.lineCanvas.innerHTML = '';

        for (let i = 1; i < this.selectedCells.length; i++) {
            const prevIndex = this.selectedCells[i - 1];
            const currIndex = this.selectedCells[i];

            const prevCell = this.grid[prevIndex];
            const currCell = this.grid[currIndex];

            const prevRect = prevCell.getBoundingClientRect();
            const currRect = currCell.getBoundingClientRect();
            const canvasRect = this.lineCanvas.getBoundingClientRect();

            const x1 = prevRect.left + prevRect.width / 2 - canvasRect.left;
            const y1 = prevRect.top + prevRect.height / 2 - canvasRect.top;
            const x2 = currRect.left + currRect.width / 2 - canvasRect.left;
            const y2 = currRect.top + currRect.height / 2 - canvasRect.top;

            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', x1);
            line.setAttribute('y1', y1);
            line.setAttribute('x2', x2);
            line.setAttribute('y2', y2);

            this.lineCanvas.appendChild(line);
        }
    }

    checkWord(word) {
        if (word.length < 3) {
            this.showMessage('Too short!', true);
            this.playCancelSound();
            return;
        }

        if (this.foundWords.has(word)) {
            this.showMessage('Already found!', true);
            this.animateInvalid();
            return;
        }

        if (this.targetWords.includes(word)) {
            this.foundWords.add(word);
            this.score += this.calculateScore(word);
            this.showMessage(`+${this.calculateScore(word)} points!`, false);
            this.playCorrectSound();
            this.animateValid();
            this.updateStats();
            this.renderWordsList();

            if (this.foundWords.size === this.targetWords.length) {
                setTimeout(() => this.showWinModal(), 500);
            }
        } else {
            this.showMessage('Not in word list', true);
            this.animateInvalid();
        }
    }

    calculateScore(word) {
        const length = word.length;
        if (length <= 3) return 100;
        if (length === 4) return 200;
        if (length === 5) return 400;
        if (length === 6) return 800;
        return 1600;
    }

    animateValid() {
        this.selectedCells.forEach(i => {
            this.grid[i].classList.add('valid');
        });
    }

    animateInvalid() {
        this.selectedCells.forEach(i => {
            this.grid[i].classList.add('invalid');
        });
    }

    showMessage(text, isError) {
        this.messageElement.textContent = text;
        this.messageElement.className = 'message' + (isError ? ' error' : '');
        setTimeout(() => {
            this.messageElement.textContent = '';
        }, 2000);
    }

    updateStats() {
        this.scoreElement.textContent = this.score;
        this.wordsCountElement.textContent = this.foundWords.size;
        this.totalWordsElement.textContent = this.targetWords.length;
    }

    renderWordsList() {
        this.wordsListElement.innerHTML = '';

        if (this.currentTab === 'by-length') {
            const wordsByLength = {};
            this.targetWords.forEach(word => {
                const len = word.length;
                if (!wordsByLength[len]) wordsByLength[len] = [];
                wordsByLength[len].push(word);
            });

            Object.keys(wordsByLength).sort((a, b) => a - b).forEach(len => {
                const group = document.createElement('div');
                group.className = 'word-group';

                const header = document.createElement('h3');
                const foundInGroup = wordsByLength[len].filter(w => this.foundWords.has(w)).length;
                header.textContent = `${len}-letter words (${foundInGroup}/${wordsByLength[len].length})`;
                group.appendChild(header);

                const wordsContainer = document.createElement('div');
                wordsContainer.className = 'words';

                wordsByLength[len].forEach(word => {
                    const wordItem = document.createElement('span');
                    wordItem.className = 'word-item';
                    if (this.foundWords.has(word)) {
                        wordItem.classList.add('found');
                        wordItem.textContent = word;
                    } else {
                        wordItem.classList.add('hidden');
                        wordItem.textContent = '•'.repeat(word.length);
                    }
                    wordsContainer.appendChild(wordItem);
                });

                group.appendChild(wordsContainer);
                this.wordsListElement.appendChild(group);
            });
        } else {
            const group = document.createElement('div');
            group.className = 'word-group';

            const header = document.createElement('h3');
            header.textContent = `Found Words (${this.foundWords.size})`;
            group.appendChild(header);

            const wordsContainer = document.createElement('div');
            wordsContainer.className = 'words';

            Array.from(this.foundWords).sort().forEach(word => {
                const wordItem = document.createElement('span');
                wordItem.className = 'word-item found';
                wordItem.textContent = word;
                wordsContainer.appendChild(wordItem);
            });

            group.appendChild(wordsContainer);
            this.wordsListElement.appendChild(group);
        }
    }

    showHint() {
        const unfoundWords = this.targetWords.filter(w => !this.foundWords.has(w));
        if (unfoundWords.length === 0) return;

        const hintWord = unfoundWords[Math.floor(Math.random() * unfoundWords.length)];
        const firstLetter = hintWord[0];

        for (let i = 0; i < this.letters.length; i++) {
            if (this.letters[i] === firstLetter) {
                this.grid[i].classList.add('hint');
                setTimeout(() => {
                    this.grid[i].classList.remove('hint');
                }, 2000);
                break;
            }
        }

        this.showMessage(`Look for a ${hintWord.length}-letter word starting with ${firstLetter}`, false);
    }

    shuffleGrid() {
        for (let i = this.letters.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.letters[i], this.letters[j]] = [this.letters[j], this.letters[i]];
        }
        this.renderGrid();
        this.showMessage('Letters shuffled!', false);
    }

    showWinModal() {
        this.finalScoreElement.textContent = this.score;
        this.winModal.classList.add('show');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new SquaresGame();
});
