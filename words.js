const WORD_LISTS = [
    {
        letters: ['P', 'L', 'A', 'Y', 'E', 'R', 'S', 'T', 'A', 'R', 'G', 'E', 'M', 'O', 'N', 'D'],
        words: ['PLAY', 'PLAYER', 'STAR', 'STARS', 'GEAR', 'GEARS', 'RAGE', 'REAL', 'SEAL', 'TALE', 'TALES', 'LATE', 'LATER', 'RATE', 'RATES', 'PLATE', 'PEAR', 'PEARL', 'LAYER', 'SLAYER']
    },
    {
        letters: ['W', 'O', 'R', 'D', 'S', 'E', 'A', 'R', 'C', 'H', 'I', 'N', 'G', 'A', 'M', 'E'],
        words: ['WORD', 'WORDS', 'SEARCH', 'GAME', 'GAMES', 'NAME', 'NAMES', 'SAME', 'RAIN', 'DRAIN', 'GRAIN', 'TRAIN', 'MAIN', 'CHAIN', 'CHAIR', 'ARCH', 'MARCH', 'REACH', 'EACH', 'TEACH']
    },
    {
        letters: ['T', 'H', 'I', 'N', 'K', 'E', 'R', 'S', 'P', 'U', 'Z', 'L', 'E', 'D', 'A', 'Y'],
        words: ['THINK', 'THINKER', 'PUZZLE', 'PUZZLED', 'DAY', 'DAYS', 'PLAY', 'DELAY', 'RELAY', 'PINK', 'RINK', 'SINK', 'LINK', 'SUNK', 'SPUNK', 'DRUNK', 'DUNK', 'HUNK', 'PUNK', 'JUNK']
    },
    {
        letters: ['B', 'R', 'A', 'I', 'N', 'S', 'T', 'O', 'R', 'M', 'I', 'N', 'G', 'E', 'A', 'M'],
        words: ['BRAIN', 'BRAINS', 'STORM', 'STORMS', 'RAIN', 'RAINS', 'TRAIN', 'TRAINS', 'STRAIN', 'MAIN', 'MAINS', 'GAIN', 'GAINS', 'TEAM', 'TEAMS', 'STEAM', 'STREAM', 'BEAM', 'SEAM', 'REAM']
    },
    {
        letters: ['C', 'R', 'E', 'A', 'T', 'I', 'V', 'E', 'M', 'I', 'N', 'D', 'S', 'E', 'T', 'S'],
        words: ['CREATE', 'CREATIVE', 'MIND', 'MINDS', 'SET', 'SETS', 'REST', 'NEST', 'TEST', 'VEST', 'BEST', 'VENT', 'VENTS', 'SENT', 'DENT', 'DENTS', 'RENT', 'RENTS', 'MINT', 'MINTS']
    },
    {
        letters: ['S', 'Q', 'U', 'A', 'R', 'E', 'S', 'G', 'A', 'M', 'E', 'P', 'L', 'A', 'Y', 'S'],
        words: ['SQUARE', 'SQUARES', 'GAME', 'GAMES', 'PLAY', 'PLAYS', 'PLAYER', 'SALE', 'SALES', 'PALE', 'MALE', 'GALE', 'REAL', 'SEAL', 'MEAL', 'PEARL', 'GEAR', 'YEAR', 'YEARS', 'LAYER']
    },
    {
        letters: ['L', 'E', 'T', 'T', 'E', 'R', 'S', 'W', 'O', 'R', 'D', 'S', 'F', 'I', 'N', 'D'],
        words: ['LETTER', 'LETTERS', 'WORD', 'WORDS', 'FIND', 'FINDS', 'WIND', 'WINDS', 'SWORD', 'SWORDS', 'LORD', 'LORDS', 'FORD', 'REST', 'NEST', 'TEST', 'WEST', 'BEST', 'FEND', 'SEND']
    },
    {
        letters: ['P', 'U', 'Z', 'Z', 'L', 'E', 'T', 'I', 'M', 'E', 'F', 'U', 'N', 'S', 'O', 'L'],
        words: ['PUZZLE', 'TIME', 'TIMES', 'FUN', 'FUNS', 'SOIL', 'FOIL', 'TOIL', 'TILE', 'TILES', 'FILE', 'FILES', 'MILE', 'MILES', 'PILE', 'PILES', 'SMILE', 'SLIM', 'SLIME', 'LIME']
    }
];

function getRandomPuzzle() {
    return WORD_LISTS[Math.floor(Math.random() * WORD_LISTS.length)];
}
