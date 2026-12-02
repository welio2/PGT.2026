// Game state
const game = {
    deck: [],
    stock: [],
    waste: [],
    foundations: [[], [], [], []],
    tableau: [[], [], [], [], [], [], []],
    moves: 0,
    score: 0,
    won: false,
    startTime: null,
    timerInterval: null,
    draggedCards: null,
    selectedPile: null,
};

// Card definitions
const SUITS = ['♠', '♥', '♣', '♦'];
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const RANK_VALUES = { 'A': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '10': 10, 'J': 11, 'Q': 12, 'K': 13 };
const RED_SUITS = ['♥', '♦'];
const SUIT_NAMES = { '♠': 'espadas', '♥': 'copas', '♣': 'paus', '♦': 'ouros' };

function awardPoints(points) {
    game.score += points;
    document.getElementById('score').textContent = game.score.toLocaleString('pt-BR');
    window.GameScoreCounter?.add('solitario', points);
}

function setMusicButtonState(isPlaying) {
    const musicBtn = document.getElementById('musicBtn');
    if (!musicBtn) return;

    musicBtn.classList.toggle('active', isPlaying);
    musicBtn.textContent = isPlaying ? '🔊 Música' : '▶ Ativar música';
}

function playBackgroundMusic() {
    const bgMusic = document.getElementById('bgMusic');
    if (!bgMusic) return;

    bgMusic.currentTime = 0;
    bgMusic.play().then(() => setMusicButtonState(true)).catch(() => setMusicButtonState(false));
}

// Initialize game
function initGame() {
    game.moves = 0;
    game.score = 0;
    game.won = false;
    game.startTime = Date.now();
    game.deck = [];
    game.stock = [];
    game.waste = [];
    game.foundations = [[], [], [], []];
    game.tableau = [[], [], [], [], [], [], []];
    game.draggedCards = null;
    game.selectedPile = null;

    document.getElementById('moves').textContent = '0';
    document.getElementById('score').textContent = '0';
    document.getElementById('status').textContent = '';
    document.getElementById('status').classList.remove('success', 'error');

    playBackgroundMusic();

    // Create deck
    for (let suit of SUITS) {
        for (let rank of RANKS) {
            game.deck.push({ suit, rank, faceUp: false });
        }
    }

    // Shuffle deck
    shuffle(game.deck);

    // Deal cards to tableau - distribuir corretamente por coluna
    for (let col = 0; col < 7; col++) {
        for (let num = 0; num <= col; num++) {
            const card = game.deck.pop();
            if (num === col) {
                card.faceUp = true;  // Última carta virada para cima
            }
            game.tableau[col].push(card);
        }
    }

    // Remaining cards go to stock
    game.stock = game.deck;

    // Start timer
    startTimer();
    render();
}

// Shuffle function (Fisher-Yates)
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Fisher-Yates shuffle
function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// Timer
function startTimer() {
    if (game.timerInterval) clearInterval(game.timerInterval);
    game.timerInterval = setInterval(updateTimer, 1000);
}

function updateTimer() {
    const elapsed = Math.floor((Date.now() - game.startTime) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    document.getElementById('timer').textContent = 
        `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// Render game
function render() {
    renderStock();
    renderWaste();
    renderFoundations();
    renderTableau();
}

function renderStock() {
    const stockEl = document.getElementById('stock');
    stockEl.innerHTML = '';
    
    if (game.stock.length > 0) {
        const cardBack = document.createElement('div');
        cardBack.className = 'card-back';
        stockEl.appendChild(cardBack);
    } else {
        stockEl.innerHTML = '<div class="empty-text">Vazio</div>';
    }
}

function renderWaste() {
    const wasteEl = document.getElementById('waste');
    wasteEl.innerHTML = '';
    
    if (game.waste.length === 0) {
        wasteEl.classList.add('empty');
        wasteEl.innerHTML = '<div class="empty-text">Vazio</div>';
    } else {
        wasteEl.classList.remove('empty');
        const card = game.waste[game.waste.length - 1];
        const cardEl = createCardElement(card);
        wasteEl.appendChild(cardEl);
    }
}

function renderFoundations() {
    for (let i = 0; i < 4; i++) {
        const foundEl = document.getElementById(`foundation-${i}`);
        foundEl.innerHTML = '';
        
        if (game.foundations[i].length > 0) {
            const card = game.foundations[i][game.foundations[i].length - 1];
            const cardEl = createCardElement(card);
            cardEl.draggable = false;
            foundEl.appendChild(cardEl);
        } else {
            foundEl.textContent = SUITS[i];
        }
    }
}

function renderTableau() {
    for (let col = 0; col < 7; col++) {
        const columnEl = document.getElementById(`column-${col}`);
        columnEl.innerHTML = '';
        
        const pileEl = document.createElement('div');
        pileEl.className = 'pile';
        pileEl.setAttribute('data-column', col);
        
        if (game.tableau[col].length === 0) {
            pileEl.classList.add('empty');
        }
        
        for (let row = 0; row < game.tableau[col].length; row++) {
            const card = game.tableau[col][row];
            const cardEl = document.createElement('div');
            
            if (card.faceUp) {
                cardEl.className = `tableau-card ${isRed(card) ? 'red' : 'black'}`;
                renderCardFace(cardEl, card);
                cardEl.setAttribute('data-row', row);
                cardEl.setAttribute('data-col', col);
                cardEl.draggable = true;
            } else {
                cardEl.className = 'tableau-card facedown';
                cardEl.setAttribute('aria-label', 'Carta fechada');
                cardEl.setAttribute('data-row', row);
                cardEl.setAttribute('data-col', col);
                cardEl.style.cursor = 'default';
            }
            
            pileEl.appendChild(cardEl);
        }
        
        columnEl.appendChild(pileEl);
    }
}

function createCardElement(card) {
    const cardEl = document.createElement('div');
    cardEl.className = `card ${isRed(card) ? 'red' : 'black'}`;
    renderCardFace(cardEl, card);
    cardEl.draggable = true;
    return cardEl;
}

function renderCardFace(cardEl, card) {
    const topCorner = document.createElement('span');
    topCorner.className = 'card-corner card-corner-top';

    const topRank = document.createElement('strong');
    topRank.textContent = card.rank;
    const topSuit = document.createElement('span');
    topSuit.textContent = card.suit;
    topCorner.append(topRank, topSuit);

    const centerSuit = document.createElement('span');
    centerSuit.className = 'card-center-suit';
    centerSuit.textContent = card.suit;
    centerSuit.setAttribute('aria-hidden', 'true');

    const bottomCorner = document.createElement('span');
    bottomCorner.className = 'card-corner card-corner-bottom';
    const bottomRank = document.createElement('strong');
    bottomRank.textContent = card.rank;
    const bottomSuit = document.createElement('span');
    bottomSuit.textContent = card.suit;
    bottomCorner.append(bottomRank, bottomSuit);

    cardEl.replaceChildren(topCorner, centerSuit, bottomCorner);
    cardEl.setAttribute('aria-label', `${card.rank} de ${SUIT_NAMES[card.suit]}`);
}

function isRed(card) {
    return RED_SUITS.includes(card.suit);
}

// Event listeners
document.getElementById('stock').addEventListener('click', () => {
    const stockEl = document.getElementById('stock');
    stockEl.style.animation = 'none';
    setTimeout(() => {
        stockEl.style.animation = 'pulse 0.4s ease-in-out';
    }, 10);
    
    if (game.stock.length > 0) {
        const card = game.stock.pop();
        card.faceUp = true;
        game.waste.push(card);
        game.moves++;
        document.getElementById('moves').textContent = game.moves;
        render();
    } else if (game.waste.length > 0) {
        game.stock = game.waste.reverse();
        game.stock.forEach(card => card.faceUp = false);
        game.waste = [];
        game.moves++;
        document.getElementById('moves').textContent = game.moves;
        render();
    }
});

document.getElementById('resetBtn').addEventListener('click', initGame);

// Drag and drop para waste pile
document.addEventListener('dragstart', (e) => {
    if (e.target.classList.contains('card') && e.target.closest('#waste')) {
        e.target.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('source', 'waste');
        e.dataTransfer.setDragImage(e.target, 50, 70);
        game.draggedCards = [game.waste[game.waste.length - 1]];
    }
});

// Tableau drag handling
document.addEventListener('dragstart', (e) => {
    if (e.target.classList.contains('tableau-card') && !e.target.classList.contains('facedown')) {
        const col = parseInt(e.target.getAttribute('data-col'));
        const row = parseInt(e.target.getAttribute('data-row'));
        
        e.target.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('source', 'tableau');
        e.dataTransfer.setData('column', col);
        e.dataTransfer.setData('row', row);
        e.dataTransfer.setDragImage(e.target, 50, 70);
        
        game.draggedCards = game.tableau[col].slice(row);
    }
});

document.addEventListener('dragend', (e) => {
    document.querySelectorAll('.dragging').forEach(el => el.classList.remove('dragging'));
});

// Drop on tableau com melhor visualização
document.addEventListener('dragover', (e) => {
    const pile = e.target.closest('.pile[data-column]');
    const foundation = e.target.closest('.foundation');
    
    if (pile || foundation) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        if (pile) pile.style.boxShadow = '0 0 30px rgba(150, 180, 255, 0.5)';
        if (foundation) foundation.style.boxShadow = '0 0 30px rgba(255, 215, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
    }
});

document.addEventListener('dragleave', (e) => {
    const pile = e.target.closest('.pile[data-column]');
    const foundation = e.target.closest('.foundation');
    
    if (pile) pile.style.boxShadow = '';
    if (foundation) foundation.style.boxShadow = '0 4px 15px rgba(255, 215, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
});

document.addEventListener('drop', (e) => {
    const pile = e.target.closest('.pile[data-column]');
    if (!pile) {
        const foundation = e.target.closest('.foundation');
        if (foundation) dropOnFoundation(e, foundation);
        return;
    }

    // Limpar estilos
    pile.style.boxShadow = '';

    e.preventDefault();
    const targetCol = parseInt(pile.getAttribute('data-column'));
    const source = e.dataTransfer.getData('source');
    
    if (source === 'tableau') {
        const fromCol = parseInt(e.dataTransfer.getData('column'));
        const fromRow = parseInt(e.dataTransfer.getData('row'));
        moveInTableau(fromCol, fromRow, targetCol);
    } else if (source === 'waste') {
        if (game.waste.length > 0) {
            const card = game.waste[game.waste.length - 1];
            if (canPlayOnTableau(card, targetCol)) {
                game.waste.pop();
                game.tableau[targetCol].push(card);
                game.moves++;
                document.getElementById('moves').textContent = game.moves;
                render();
            }
        }
    }
});

// Drop on foundation
function dropOnFoundation(e, foundationEl) {
    foundationEl.style.boxShadow = '';
    e.preventDefault();
    const foundationIndex = Array.from(document.querySelectorAll('.foundation')).indexOf(foundationEl);
    const source = e.dataTransfer.getData('source');
    
    if (source === 'tableau') {
        const fromCol = parseInt(e.dataTransfer.getData('column'));
        const fromRow = parseInt(e.dataTransfer.getData('row'));
        
        if (game.tableau[fromCol].length - 1 === fromRow) {
            const card = game.tableau[fromCol][fromRow];
            if (canPlayOnFoundation(card, foundationIndex)) {
                game.tableau[fromCol].pop();
                game.foundations[foundationIndex].push(card);
                revealExposedCard(fromCol);
                game.moves++;
                awardPoints(10);
                document.getElementById('moves').textContent = game.moves;
                checkWin();
                render();
            }
        }
    } else if (source === 'waste') {
        if (game.waste.length > 0) {
            const card = game.waste[game.waste.length - 1];
            if (canPlayOnFoundation(card, foundationIndex)) {
                game.waste.pop();
                game.foundations[foundationIndex].push(card);
                game.moves++;
                awardPoints(10);
                document.getElementById('moves').textContent = game.moves;
                checkWin();
                render();
            }
        }
    }
}

// Move validation
function canPlayOnTableau(card, colIndex) {
    const column = game.tableau[colIndex];
    
    if (column.length === 0) {
        return card.rank === 'K';
    }
    
    const topCard = column[column.length - 1];
    const suitMatch = isRed(card) !== isRed(topCard);
    const rankMatch = RANK_VALUES[topCard.rank] === RANK_VALUES[card.rank] + 1;
    
    return suitMatch && rankMatch;
}

function moveInTableau(fromCol, fromRow, toCol) {
    if (fromCol === toCol) return;
    
    // Verificar se fromRow é válido e se a carta está virada para cima
    if (fromRow < 0 || fromRow >= game.tableau[fromCol].length) return;
    if (!game.tableau[fromCol][fromRow].faceUp) return;
    
    const card = game.tableau[fromCol][fromRow];
    
    if (!canPlayOnTableau(card, toCol)) return;
    
    const cardsToMove = game.tableau[fromCol].splice(fromRow);
    game.tableau[toCol].push(...cardsToMove);
    
    revealExposedCard(fromCol);
    
    game.moves++;
    document.getElementById('moves').textContent = game.moves;
    render();
}

function revealExposedCard(colIndex) {
    const column = game.tableau[colIndex];
    const exposedCard = column[column.length - 1];
    if (exposedCard && !exposedCard.faceUp) {
        exposedCard.faceUp = true;
        awardPoints(5);
    }
}

function canPlayOnFoundation(card, foundationIndex) {
    // Validar índice
    if (foundationIndex < 0 || foundationIndex >= 4) return false;
    
    const suit = SUITS[foundationIndex];
    
    if (card.suit !== suit) return false;
    
    const foundation = game.foundations[foundationIndex];
    
    if (foundation.length === 0) {
        return card.rank === 'A';
    }
    
    const topCard = foundation[foundation.length - 1];
    return RANK_VALUES[card.rank] === RANK_VALUES[topCard.rank] + 1;
}

// Check win condition
function checkWin() {
    const won = game.foundations.every(f => f.length === 13);
    if (won && !game.won) {
        game.won = true;
        awardPoints(250);
        const elapsed = Math.floor((Date.now() - game.startTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        const timeStr = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        
        setTimeout(() => {
            const statusEl = document.getElementById('status');
            if (statusEl) {
                statusEl.textContent = `🎉 Parabéns! Você venceu em ${game.moves} movimentos e ${timeStr}!`;
                statusEl.classList.add('success');
                console.log('🏆 Vitória! ' + timeStr);
            }
            
            // Animar as fundações
            document.querySelectorAll('.foundation').forEach((el, i) => {
                setTimeout(() => {
                    el.style.animation = 'pulse 0.6s ease-in-out 2';
                }, i * 100);
            });
            
            clearInterval(game.timerInterval);
        }, 300);
    }
}

// Initialize on load
window.addEventListener('load', () => {
    setupMusicControls();
    initGame();
});

// Controle de música melhorado
function setupMusicControls() {
    const bgMusic = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicBtn');
    
    if (!bgMusic || !musicBtn) {
        console.error('❌ Elementos de áudio não encontrados');
        return;
    }

    // Configurar música
    bgMusic.loop = true;
    bgMusic.volume = 0.4;

    // Tentar pré-carregar
    bgMusic.preload = 'auto';
    
    // Evento de sucesso no carregamento
    bgMusic.addEventListener('canplay', () => {
        console.log('✅ Áudio pronto para tocar');
    });

    // Evento de erro
    bgMusic.addEventListener('error', (e) => {
        console.error('❌ Erro ao carregar áudio:', e);
        console.error('Tipo de erro:', bgMusic.error?.code);
        console.error('Mensagem:', bgMusic.error?.message);
        musicBtn.textContent = '⚠️ Erro de Áudio';
        musicBtn.disabled = true;
    });

    // Botão de controle de música
    musicBtn.addEventListener('click', () => {
        if (!bgMusic.paused) {
            bgMusic.pause();
            setMusicButtonState(false);
        } else {
            bgMusic.play().then(() => setMusicButtonState(true)).catch(() => setMusicButtonState(false));
        }
    });

    // Controle de volume
    const volumeControl = document.createElement('input');
    volumeControl.type = 'range';
    volumeControl.min = '0';
    volumeControl.max = '100';
    volumeControl.value = '40';
    volumeControl.setAttribute('aria-label', 'Volume da música');
    volumeControl.className = 'volume-control';
    volumeControl.style.width = '100px';
    volumeControl.style.marginLeft = '10px';
    volumeControl.style.cursor = 'pointer';
    
    volumeControl.addEventListener('input', (e) => {
        bgMusic.volume = e.target.value / 100;
        console.log(`🔊 Volume ajustado para ${e.target.value}%`);
    });
    
    // Tentar adicionar controle de volume (se houver espaço)
    try {
        const controlsDiv = document.querySelector('.controls');
        if (controlsDiv) {
            controlsDiv.appendChild(volumeControl);
        }
    } catch (e) {
        console.log('Controle de volume não adicionado');
    }

    // Log do status inicial
    console.log('🎵 Sistema de áudio inicializado');
    console.log('Arquivo: aria-math.mp3');
    console.log('Volume: 40%');
}
