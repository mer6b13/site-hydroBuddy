/* ===== HYDROBUDDY v2.0 - Seu Amigo da Hidratação! ===== */

// ===== DATA & STATE =====
const STORAGE_KEY = 'hydrobuddy_data_v2';

const MASCOTS = {
    blob: { emoji: '🐳', name: 'Blob', color: '#00B4D8', bodyEmoji: '🐳' },
    drop: { emoji: '💧', name: 'Drop', color: '#00B4D8', bodyEmoji: '💧' },
    duck: { emoji: '🐥', name: 'Patinho', color: '#FFE66D', bodyEmoji: '🐥' },
    frog: { emoji: '🐸', name: 'Sapo', color: '#06D6A0', bodyEmoji: '🐸' },
    fish: { emoji: '🐠', name: 'Peixe', color: '#FF6B6B', bodyEmoji: '🐠' },
    octopus: { emoji: '🐙', name: 'Polvo', color: '#9B5DE5', bodyEmoji: '🐙' }
};

const THEMES = {
    ocean: { name: 'Oceano', primary: '#00B4D8', primaryDark: '#0077B6', primaryLight: '#90E0EF', bgStart: '#E0F7FA', bgEnd: '#B2EBF2' },
    sunset: { name: 'Pôr do Sol', primary: '#FF6B6B', primaryDark: '#EE5A5A', primaryLight: '#FFB4B4', bgStart: '#FFF5F5', bgEnd: '#FFE0E0' },
    forest: { name: 'Floresta', primary: '#06D6A0', primaryDark: '#118AB2', primaryLight: '#90E0EF', bgStart: '#E0F7F0', bgEnd: '#B2EBD5' },
    purple: { name: 'Roxo', primary: '#9B5DE5', primaryDark: '#F15BB5', primaryLight: '#F0BBF5', bgStart: '#F5E0FF', bgEnd: '#E0BBF5' },
    dark: { name: 'Noturno', primary: '#457B9D', primaryDark: '#1D3557', primaryLight: '#A8DADC', bgStart: '#1D3557', bgEnd: '#457B9D', textDark: '#F1FAEE', textLight: '#A8DADC' }
};

const DEFAULT_ACHIEVEMENTS = [
    { id: 'first_drink', emoji: '🍼', name: 'Primeiro Gole', threshold: 1, type: 'count', reward: 20, unlocked: false, desc: 'Beba água pela primeira vez' },
    { id: 'morning', emoji: '🌅', name: 'Madrugador', threshold: 1, type: 'morning', reward: 30, unlocked: false, desc: 'Beba água antes das 10h' },
    { id: 'halfway', emoji: '⛰️', name: 'Meio Caminho', threshold: 50, type: 'percent', reward: 40, unlocked: false, desc: 'Alcance 50% da meta' },
    { id: 'three_cups', emoji: '🥉', name: '3 Copos', threshold: 3, type: 'cups', reward: 30, unlocked: false, desc: 'Beba 3 vezes no dia' },
    { id: 'five_cups', emoji: '🥈', name: '5 Copos', threshold: 5, type: 'cups', reward: 50, unlocked: false, desc: 'Beba 5 vezes no dia' },
    { id: 'ten_cups', emoji: '🥇', name: '10 Copos', threshold: 10, type: 'cups', reward: 100, unlocked: false, desc: 'Beba 10 vezes no dia' },
    { id: 'champion', emoji: '👑', name: 'Campeão', threshold: 100, type: 'percent', reward: 100, unlocked: false, desc: 'Complete 100% da meta' },
    { id: 'streak_3', emoji: '🔥', name: '3 Dias', threshold: 3, type: 'streak', reward: 60, unlocked: false, desc: 'Complete 3 dias seguidos' },
    { id: 'streak_7', emoji: '🌟', name: '7 Dias', threshold: 7, type: 'streak', reward: 150, unlocked: false, desc: 'Complete 7 dias seguidos' },
    { id: 'streak_30', emoji: '💎', name: '30 Dias', threshold: 30, type: 'streak', reward: 500, unlocked: false, desc: 'Complete 30 dias seguidos' },
    { id: 'night_owl', emoji: '🦉', name: 'Coruja', threshold: 1, type: 'night', reward: 40, unlocked: false, desc: 'Beba água depois das 22h' },
    { id: 'weekend', emoji: '🎉', name: 'Fim de Semana', threshold: 1, type: 'weekend', reward: 50, unlocked: false, desc: 'Complete a meta no fim de semana' },
];

const REWARDS = [
    { id: 'crown', emoji: '👑', name: 'Coroa Real', price: 200, type: 'accessory' },
    { id: 'glasses', emoji: '🕶️', name: 'Óculos Estiloso', price: 150, type: 'accessory' },
    { id: 'hat', emoji: '🎩', name: 'Cartola', price: 180, type: 'accessory' },
    { id: 'flower', emoji: '🌸', name: 'Flor', price: 100, type: 'accessory' },
    { id: 'sunglasses', emoji: '😎', name: 'Óculos de Sol', price: 120, type: 'accessory' },
    { id: 'bow', emoji: '🎀', name: 'Laço', price: 80, type: 'accessory' },
    { id: 'balloon', emoji: '🎈', name: 'Balão', price: 90, type: 'accessory' },
    { id: 'star', emoji: '⭐', name: 'Estrela', price: 250, type: 'accessory' },
];

const CHALLENGES = [
    { id: 'morning_drink', emoji: '🌅', name: 'Bom Dia!', desc: 'Beba 250ml antes das 10h', target: 250, type: 'morning', reward: 50 },
    { id: 'noon_drink', emoji: '☀️', name: 'Hora do Almoço', desc: 'Beba 500ml antes das 14h', target: 500, type: 'noon', reward: 50 },
    { id: 'afternoon_drink', emoji: '🌤️', name: 'Tarde Produtiva', desc: 'Beba 750ml antes das 18h', target: 750, type: 'afternoon', reward: 75 },
    { id: 'full_day', emoji: '✨', name: 'Dia Completo', desc: 'Alcance 100% da meta', target: 100, type: 'percent', reward: 100 },
];

const MASCOT_MESSAGES = {
    thirsty: [
        'Estou com sede! Me dê água! 🥺',
        'Água, água... preciso de água! 💧',
        'Vamos beber água juntos? 🌊',
        'Meu corpo precisa de hidratação! 😅',
        'Hmm... que tal um gole agora? 🥤',
        'Estou ficando seco aqui! 😰',
        'Um copinho de água, por favor! 🙏',
        'Hidratação é vida! 💙'
    ],
    happy: [
        'Obrigado! Estou me sentindo ótimo! 😊',
        'Que delícia! Mais um pouquinho? 💙',
        'Você é demais! Continue assim! 🎉',
        'Estou ficando hidratado! 😍',
        'Sluuuurp! Que refrescante! ❄️',
        'Muito bom! Vamos mais! 👍',
        'Estou quase no topo! 🏔️',
        'A água faz bem pra alma! ✨'
    ],
    excited: [
        'WOOOOW! Estou super feliz! 🤩',
        'Você é a melhor pessoa do mundo! 🌍',
        'Metas batidas! Vamos comemorar! 🎊',
        'Hidratado e radiante! ✨',
        'Você é um campeão da água! 🏆',
        'INCRÍVEL! Você conseguiu! 🎉',
        'Parabéns! Você é demais! 🥳',
        'Meta batida! Que orgulho! 🌟'
    ]
};

let appData = {
    name: '',
    weight: 70,
    goal: 2500,
    current: 0,
    drinks: [],
    streak: 0,
    lastDate: null,
    level: 1,
    xp: 0,
    xpToNext: 100,
    coins: 0,
    mascot: 'blob',
    theme: 'ocean',
    accessories: [],
    equippedAccessory: null,
    achievements: JSON.parse(JSON.stringify(DEFAULT_ACHIEVEMENTS)),
    challenges: JSON.parse(JSON.stringify(CHALLENGES.map(c => ({...c, progress: 0, completed: false})))),
    reminders: true,
    sound: true,
    vibration: true,
    firstVisit: true
};

// Audio Context
let audioCtx = null;

// ===== DOM ELEMENTS =====
function getEl(id) { return document.getElementById(id); }

const screens = {
    welcome: getEl('welcome-screen'),
    setup: getEl('setup-screen'),
    main: getEl('main-screen')
};

const modals = {
    custom: getEl('custom-modal'),
    settings: getEl('settings-modal'),
    achievement: getEl('achievement-modal'),
    levelup: getEl('levelup-modal')
};

// ===== INITIALIZATION =====
function init() {
    loadData();
    checkDayChange();
    setupEventListeners();
    setupMascotEyes();
    applyTheme();

    if (appData.firstVisit || !appData.name) {
        showScreen('welcome');
    } else {
        showScreen('main');
        updateUI();
    }

    // Reminder loop
    if (appData.reminders) {
        setInterval(checkReminders, 60000);
    }

    // Initialize audio on first interaction
    document.addEventListener('click', initAudio, { once: true });
    document.addEventListener('touchstart', initAudio, { once: true });
}

function initAudio() {
    if (!audioCtx && typeof AudioContext !== 'undefined') {
        audioCtx = new AudioContext();
    }
}

function loadData() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            appData = { ...appData, ...parsed };
            if (!appData.achievements || appData.achievements.length !== DEFAULT_ACHIEVEMENTS.length) {
                appData.achievements = JSON.parse(JSON.stringify(DEFAULT_ACHIEVEMENTS));
            }
            if (!appData.challenges) {
                appData.challenges = JSON.parse(JSON.stringify(CHALLENGES.map(c => ({...c, progress: 0, completed: false}))));
            }
            if (!appData.level) { appData.level = 1; appData.xp = 0; appData.xpToNext = 100; appData.coins = 0; }
            if (!appData.mascot) appData.mascot = 'blob';
            if (!appData.theme) appData.theme = 'ocean';
            if (!appData.accessories) appData.accessories = [];
        }
    } catch (e) {
        console.log('No saved data');
    }
}

function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
}

function checkDayChange() {
    const today = new Date().toDateString();
    if (appData.lastDate && appData.lastDate !== today) {
        const yesterday = new Date(appData.lastDate);
        const yesterdaysDrinks = appData.drinks.filter(d => new Date(d.time).toDateString() === yesterday.toDateString());
        const yesterdaysTotal = yesterdaysDrinks.reduce((s, d) => s + d.amount, 0);
        if (yesterdaysTotal >= appData.goal) {
            appData.streak++;
            showToast('🎉', `Sequência de ${appData.streak} dias!`);
            playSound('streak');
        } else {
            appData.streak = 0;
        }
        // Reset daily data
        appData.current = 0;
        appData.challenges = JSON.parse(JSON.stringify(CHALLENGES.map(c => ({...c, progress: 0, completed: false}))));
        // Keep drinks for stats (last 30 days)
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - 30);
        appData.drinks = appData.drinks.filter(d => new Date(d.time) > cutoff);
    }
    appData.lastDate = today;
    saveData();
}

// ===== SCREEN MANAGEMENT =====
function showScreen(name) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[name].classList.add('active');
}

// ===== SOUND ENGINE =====
function playSound(type) {
    if (!appData.sound || !audioCtx) return;
    
    try {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        switch(type) {
            case 'drink':
                osc.type = 'sine';
                osc.frequency.setValueAtTime(600, audioCtx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.15);
                gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
                osc.start(audioCtx.currentTime);
                osc.stop(audioCtx.currentTime + 0.3);
                // Bubble sound
                setTimeout(() => {
                    const osc2 = audioCtx.createOscillator();
                    const gain2 = audioCtx.createGain();
                    osc2.connect(gain2);
                    gain2.connect(audioCtx.destination);
                    osc2.type = 'sine';
                    osc2.frequency.setValueAtTime(800, audioCtx.currentTime);
                    osc2.frequency.exponentialRampToValueAtTime(400, audioCtx.currentTime + 0.2);
                    gain2.gain.setValueAtTime(0.2, audioCtx.currentTime);
                    gain2.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
                    osc2.start(audioCtx.currentTime);
                    osc2.stop(audioCtx.currentTime + 0.2);
                }, 100);
                break;
            case 'achievement':
                // Victory fanfare
                [523, 659, 784, 1047].forEach((freq, i) => {
                    setTimeout(() => {
                        const o = audioCtx.createOscillator();
                        const g = audioCtx.createGain();
                        o.connect(g);
                        g.connect(audioCtx.destination);
                        o.type = 'triangle';
                        o.frequency.setValueAtTime(freq, audioCtx.currentTime);
                        g.gain.setValueAtTime(0.2, audioCtx.currentTime);
                        g.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
                        o.start(audioCtx.currentTime);
                        o.stop(audioCtx.currentTime + 0.3);
                    }, i * 100);
                });
                break;
            case 'levelup':
                [440, 554, 659, 880].forEach((freq, i) => {
                    setTimeout(() => {
                        const o = audioCtx.createOscillator();
                        const g = audioCtx.createGain();
                        o.connect(g);
                        g.connect(audioCtx.destination);
                        o.type = 'sine';
                        o.frequency.setValueAtTime(freq, audioCtx.currentTime);
                        g.gain.setValueAtTime(0.25, audioCtx.currentTime);
                        g.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
                        o.start(audioCtx.currentTime);
                        o.stop(audioCtx.currentTime + 0.4);
                    }, i * 120);
                });
                break;
            case 'streak':
                [523, 659, 784, 1047, 784, 1047].forEach((freq, i) => {
                    setTimeout(() => {
                        const o = audioCtx.createOscillator();
                        const g = audioCtx.createGain();
                        o.connect(g);
                        g.connect(audioCtx.destination);
                        o.type = 'sine';
                        o.frequency.setValueAtTime(freq, audioCtx.currentTime);
                        g.gain.setValueAtTime(0.2, audioCtx.currentTime);
                        g.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
                        o.start(audioCtx.currentTime);
                        o.stop(audioCtx.currentTime + 0.2);
                    }, i * 80);
                });
                break;
            case 'buy':
                osc.type = 'sine';
                osc.frequency.setValueAtTime(1200, audioCtx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.1);
                gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
                osc.start(audioCtx.currentTime);
                osc.stop(audioCtx.currentTime + 0.15);
                break;
            case 'error':
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(200, audioCtx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.2);
                gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
                osc.start(audioCtx.currentTime);
                osc.stop(audioCtx.currentTime + 0.2);
                break;
            case 'click':
                osc.type = 'sine';
                osc.frequency.setValueAtTime(800, audioCtx.currentTime);
                gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
                osc.start(audioCtx.currentTime);
                osc.stop(audioCtx.currentTime + 0.1);
                break;
        }
    } catch (e) {}
}

function vibrate(pattern) {
    if (appData.vibration && navigator.vibrate) {
        navigator.vibrate(pattern);
    }
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Welcome
    getEl('start-btn').addEventListener('click', () => {
        playSound('click');
        showScreen('setup');
    });

    // Setup
    getEl('save-setup-btn').addEventListener('click', saveSetup);
    getEl('user-weight').addEventListener('input', updateGoalPreview);

    // Mascot selector in setup
    document.getElementById('setup-mascot-selector').addEventListener('click', (e) => {
        const option = e.target.closest('.mascot-option');
        if (option) {
            document.querySelectorAll('#setup-mascot-selector .mascot-option').forEach(o => o.classList.remove('active'));
            option.classList.add('active');
            appData.mascot = option.dataset.mascot;
            playSound('click');
        }
    });

    // Drink buttons
    document.querySelectorAll('.drink-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const amount = parseInt(btn.dataset.amount);
            const emoji = btn.dataset.emoji;
            addDrink(amount, emoji);
        });
    });

    // Custom amount
    getEl('custom-amount-btn').addEventListener('click', () => {
        playSound('click');
        openModal('custom');
    });
    getEl('confirm-custom-btn').addEventListener('click', confirmCustomAmount);
    document.querySelectorAll('.quick-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            getEl('custom-amount-input').value = btn.dataset.val;
            playSound('click');
        });
    });

    // Modals
    getEl('settings-btn').addEventListener('click', () => {
        playSound('click');
        openSettings();
    });
    getEl('sound-toggle-btn').addEventListener('click', () => {
        appData.sound = !appData.sound;
        getEl('sound-toggle-btn').textContent = appData.sound ? '🔊' : '🔇';
        getEl('sound-toggle-btn').classList.toggle('muted', !appData.sound);
        saveData();
        if (appData.sound) playSound('click');
    });

    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', closeAllModals);
    });

    Object.values(modals).forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeAllModals();
        });
    });

    // Settings
    getEl('settings-name').addEventListener('change', (e) => {
        appData.name = e.target.value;
        saveData();
        updateUI();
    });
    getEl('settings-goal').addEventListener('change', (e) => {
        appData.goal = parseInt(e.target.value) || 2500;
        saveData();
        updateUI();
    });
    getEl('reminders-toggle').addEventListener('change', (e) => {
        appData.reminders = e.target.checked;
        saveData();
    });
    getEl('sound-toggle').addEventListener('change', (e) => {
        appData.sound = e.target.checked;
        getEl('sound-toggle-btn').textContent = appData.sound ? '🔊' : '🔇';
        getEl('sound-toggle-btn').classList.toggle('muted', !appData.sound);
        saveData();
    });
    getEl('vibration-toggle').addEventListener('change', (e) => {
        appData.vibration = e.target.checked;
        saveData();
    });
    getEl('reset-day-btn').addEventListener('click', () => {
        if (confirm('Tem certeza que quer resetar o dia? 🥺')) {
            appData.current = 0;
            appData.drinks = appData.drinks.filter(d =>
                new Date(d.time).toDateString() !== new Date().toDateString()
            );
            appData.challenges = JSON.parse(JSON.stringify(CHALLENGES.map(c => ({...c, progress: 0, completed: false}))));
            saveData();
            updateUI();
            closeAllModals();
            showToast('🔄', 'Dia resetado!');
        }
    });
    getEl('reset-all-btn').addEventListener('click', () => {
        if (confirm('Tem CERTEZA que quer apagar TUDO? 🥺💔')) {
            localStorage.removeItem(STORAGE_KEY);
            location.reload();
        }
    });

    // Mascot selector in settings
    document.getElementById('settings-mascot-selector').addEventListener('click', (e) => {
        const option = e.target.closest('.mascot-option');
        if (option) {
            document.querySelectorAll('#settings-mascot-selector .mascot-option').forEach(o => o.classList.remove('active'));
            option.classList.add('active');
            appData.mascot = option.dataset.mascot;
            saveData();
            applyTheme();
            updateUI();
            playSound('click');
        }
    });

    // Theme selector
    document.getElementById('theme-selector').addEventListener('click', (e) => {
        const option = e.target.closest('.theme-option');
        if (option) {
            document.querySelectorAll('#theme-selector .theme-option').forEach(o => o.classList.remove('active'));
            option.classList.add('active');
            appData.theme = option.dataset.theme;
            saveData();
            applyTheme();
            playSound('click');
        }
    });

    // Mascot click
    getEl('main-mascot').addEventListener('click', () => {
        const mascot = getEl('main-mascot');
        mascot.classList.add('jump');
        setTimeout(() => mascot.classList.remove('jump'), 600);
        updateMascotMessage(true);
        playSound('click');
    });

    // Stats tabs
    document.querySelectorAll('.stats-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.stats-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderStats(tab.dataset.tab);
            playSound('click');
        });
    });

    // Unlock modal OK
    getEl('unlock-ok-btn').addEventListener('click', () => {
        closeAllModals();
        playSound('click');
    });
    getEl('levelup-ok-btn').addEventListener('click', () => {
        closeAllModals();
        playSound('click');
    });
}

function setupMascotEyes() {
    document.addEventListener('mousemove', (e) => {
        const pupils = document.querySelectorAll('.pupil');
        pupils.forEach(pupil => {
            const rect = pupil.parentElement.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            const angle = Math.atan2(e.clientY - y, e.clientX - x);
            const dist = Math.min(5, Math.hypot(e.clientX - x, e.clientY - y) / 10);
            const px = Math.cos(angle) * dist;
            const py = Math.sin(angle) * dist;
            pupil.style.transform = `translate(calc(-50% + ${px}px), calc(-50% + ${py}px))`;
        });
    });
}

// ===== THEME =====
function applyTheme() {
    const theme = THEMES[appData.theme] || THEMES.ocean;
    const container = getEl('app-container');
    container.dataset.theme = appData.theme;

    // Update CSS variables dynamically
    document.documentElement.style.setProperty('--primary', theme.primary);
    document.documentElement.style.setProperty('--primary-dark', theme.primaryDark);
    document.documentElement.style.setProperty('--primary-light', theme.primaryLight);
    document.documentElement.style.setProperty('--bg-gradient-start', theme.bgStart);
    document.documentElement.style.setProperty('--bg-gradient-end', theme.bgEnd);
    if (theme.textDark) {
        document.documentElement.style.setProperty('--text-dark', theme.textDark);
        document.documentElement.style.setProperty('--text-light', theme.textLight);
    } else {
        document.documentElement.style.setProperty('--text-dark', '#1D3557');
        document.documentElement.style.setProperty('--text-light', '#457B9D');
    }

    // Update mascot body color
    const mascotBody = getEl('mascot-body-blob');
    if (mascotBody) {
        const mascotData = MASCOTS[appData.mascot] || MASCOTS.blob;
        mascotBody.style.background = `linear-gradient(135deg, ${mascotData.color} 0%, ${theme.primaryDark} 100%)`;
    }

    // Update meta theme-color
    document.querySelector('meta[name="theme-color"]').content = theme.primary;
}

// ===== SETUP =====
function updateGoalPreview() {
    const weight = parseInt(getEl('user-weight').value) || 70;
    const goal = Math.round(weight * 35);
    getEl('goal-display').textContent = (goal / 1000).toFixed(1) + ' L';
}

function saveSetup() {
    const name = getEl('user-name').value.trim();
    const weight = parseInt(getEl('user-weight').value) || 70;

    if (!name) {
        getEl('user-name').classList.add('shake');
        setTimeout(() => getEl('user-name').classList.remove('shake'), 500);
        return;
    }

    appData.name = name;
    appData.weight = weight;
    appData.goal = Math.round(weight * 35);
    appData.firstVisit = false;
    saveData();

    applyTheme();
    showScreen('main');
    updateUI();
    showToast('🎉', `Bem-vindo, ${name}!`);
    playSound('achievement');
    vibrate([50, 50, 100]);
}

// ===== DRINK LOGIC =====
function addDrink(amount, emoji) {
    const now = new Date();
    const drink = {
        amount: amount,
        emoji: emoji || '💧',
        time: now.toISOString()
    };

    appData.drinks.push(drink);
    appData.current += amount;

    // XP & Coins
    const xpGained = Math.floor(amount / 10);
    const coinsGained = Math.floor(amount / 20);
    addXP(xpGained);
    appData.coins += coinsGained;

    // Challenge progress
    updateChallenges();

    saveData();

    // Animations
    const mascot = getEl('main-mascot');
    mascot.classList.add('jump');
    setTimeout(() => mascot.classList.remove('jump'), 600);

    // Splash effect
    createSplash();

    // Floating XP
    showFloatingXP(xpGained, coinsGained);

    // Confetti on milestones
    const percent = (appData.current / appData.goal) * 100;
    if (percent >= 100) {
        launchConfetti(80);
        playSound('achievement');
        vibrate([100, 50, 100, 50, 200]);
    } else if (percent >= 50 && (appData.current - amount) / appData.goal < 0.5) {
        launchConfetti(30);
        playSound('levelup');
        vibrate([100, 50, 100]);
    } else {
        playSound('drink');
        vibrate(50);
    }

    checkAchievements();
    updateUI();
    showToast(emoji, `+${amount}ml! +${xpGained}XP +${coinsGained}💎`);
}

function addXP(amount) {
    appData.xp += amount;
    while (appData.xp >= appData.xpToNext) {
        appData.xp -= appData.xpToNext;
        appData.level++;
        appData.xpToNext = Math.floor(appData.xpToNext * 1.2);
        appData.coins += 50 + (appData.level * 10);
        showLevelUp();
    }
    saveData();
}

function showLevelUp() {
    getEl('levelup-new').textContent = appData.level;
    getEl('levelup-coins').textContent = 50 + (appData.level * 10);
    openModal('levelup');
    playSound('levelup');
    vibrate([100, 50, 100, 50, 100, 50, 200]);
    launchConfetti(50);
}

function showFloatingXP(xp, coins) {
    const container = getEl('main-mascot');
    const rect = container.getBoundingClientRect();
    const el = document.createElement('div');
    el.className = 'float-text';
    el.textContent = `+${xp}XP +${coins}💎`;
    el.style.left = (rect.left + rect.width / 2 - 50) + 'px';
    el.style.top = (rect.top) + 'px';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1500);
}

function createSplash() {
    const container = getEl('splash-container');
    for (let i = 0; i < 8; i++) {
        const drop = document.createElement('div');
        drop.className = 'splash-drop';
        drop.style.left = (45 + Math.random() * 10) + '%';
        drop.style.bottom = (30 + Math.random() * 20) + '%';
        drop.style.animationDelay = (Math.random() * 0.3) + 's';
        drop.style.width = (10 + Math.random() * 15) + 'px';
        drop.style.height = drop.style.width;
        container.appendChild(drop);
        setTimeout(() => drop.remove(), 1000);
    }
}

function updateChallenges() {
    const today = new Date().toDateString();
    const todayDrinks = appData.drinks.filter(d => new Date(d.time).toDateString() === today);
    const totalToday = todayDrinks.reduce((s, d) => s + d.amount, 0);
    const count = todayDrinks.length;
    const hour = new Date().getHours();
    const percent = (totalToday / appData.goal) * 100;

    let newComplete = false;

    appData.challenges.forEach(ch => {
        if (ch.completed) return;
        let progress = 0;
        let completed = false;

        switch(ch.type) {
            case 'morning':
                if (hour < 10) {
                    progress = Math.min(100, (totalToday / ch.target) * 100);
                    completed = totalToday >= ch.target && hour < 10;
                } else {
                    progress = totalToday >= ch.target ? 100 : 0;
                }
                break;
            case 'noon':
                if (hour < 14) {
                    progress = Math.min(100, (totalToday / ch.target) * 100);
                    completed = totalToday >= ch.target && hour < 14;
                } else {
                    progress = totalToday >= ch.target ? 100 : 0;
                }
                break;
            case 'afternoon':
                if (hour < 18) {
                    progress = Math.min(100, (totalToday / ch.target) * 100);
                    completed = totalToday >= ch.target && hour < 18;
                } else {
                    progress = totalToday >= ch.target ? 100 : 0;
                }
                break;
            case 'percent':
                progress = Math.min(100, percent);
                completed = percent >= ch.target;
                break;
        }

        ch.progress = progress;
        if (completed && !ch.completed) {
            ch.completed = true;
            appData.coins += ch.reward;
            newComplete = true;
            showToast('🎯', `Desafio: ${ch.name}! +${ch.reward}💎`);
            playSound('achievement');
        }
    });

    if (newComplete) saveData();
}

function confirmCustomAmount() {
    const val = parseInt(getEl('custom-amount-input').value);
    if (!val || val < 50) {
        getEl('custom-amount-input').classList.add('shake');
        setTimeout(() => getEl('custom-amount-input').classList.remove('shake'), 500);
        playSound('error');
        return;
    }
    closeAllModals();
    addDrink(val, '🥤');
    getEl('custom-amount-input').value = '';
}

// ===== UI UPDATES =====
function updateUI() {
    // Greeting
    const hour = new Date().getHours();
    let greeting = 'Oi';
    if (hour < 12) greeting = 'Bom dia';
    else if (hour < 18) greeting = 'Boa tarde';
    else greeting = 'Boa noite';
    getEl('greeting').textContent = `${greeting}${appData.name ? ', ' + appData.name : ''}! 👋`;

    // Streak
    getEl('streak-count').textContent = appData.streak;

    // Player stats
    getEl('player-level').textContent = appData.level;
    getEl('player-coins').textContent = appData.coins;
    getEl('player-xp').textContent = `${appData.xp}/${appData.xpToNext}`;

    // XP bar
    const xpPercent = (appData.xp / appData.xpToNext) * 100;
    getEl('xp-fill').style.width = xpPercent + '%';

    // Progress
    getEl('current-amount').textContent = `${appData.current} ml`;
    getEl('goal-amount').textContent = `/ ${appData.goal} ml`;

    const percent = Math.min(100, (appData.current / appData.goal) * 100);
    getEl('progress-fill').style.width = percent + '%';
    getEl('progress-wave').style.width = percent + '%';
    getEl('water-level').style.height = percent + '%';

    // Mascot
    updateMascotState(percent);

    // Sound button
    getEl('sound-toggle-btn').textContent = appData.sound ? '🔊' : '🔇';
    getEl('sound-toggle-btn').classList.toggle('muted', !appData.sound);

    // Last drink
    const todayDrinks = appData.drinks.filter(d =>
        new Date(d.time).toDateString() === new Date().toDateString()
    );
    if (todayDrinks.length > 0) {
        const last = todayDrinks[todayDrinks.length - 1];
        const time = new Date(last.time);
        const timeStr = time.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        getEl('last-drink-time').textContent = timeStr;
    } else {
        getEl('last-drink-time').textContent = '--';
    }

    // Challenges
    renderChallenges();

    // Achievements
    renderAchievements();

    // Rewards
    renderRewards();

    // Stats
    renderStats('week');

    // History
    renderHistory();
}

function updateMascotState(percent) {
    const mouth = getEl('mascot-mouth');
    const speech = getEl('mascot-speech');

    if (percent >= 100) {
        mouth.className = 'mouth happy';
    } else if (percent >= 50) {
        mouth.className = 'mouth';
        mouth.style.height = '25px';
        mouth.style.borderRadius = '0 0 40px 40px';
    } else {
        mouth.className = 'mouth';
        mouth.style.height = '15px';
        mouth.style.borderRadius = '0 0 20px 20px';
    }

    updateMascotMessage();
}

function updateMascotMessage(force = false) {
    const percent = (appData.current / appData.goal) * 100;
    const speech = getEl('mascot-speech');

    let msgs = MASCOT_MESSAGES.thirsty;
    if (percent >= 100) msgs = MASCOT_MESSAGES.excited;
    else if (percent >= 50) msgs = MASCOT_MESSAGES.happy;

    if (force || speech.dataset.last !== String(Math.floor(percent / 10))) {
        const msg = msgs[Math.floor(Math.random() * msgs.length)];
        speech.innerHTML = `<p>${msg}</p>`;
        speech.dataset.last = String(Math.floor(percent / 10));
        speech.style.animation = 'none';
        speech.offsetHeight;
        speech.style.animation = 'speechPop 0.3s ease';
    }
}

// ===== CHALLENGES =====
function renderChallenges() {
    const list = getEl('challenges-list');
    list.innerHTML = '';

    appData.challenges.forEach(ch => {
        const div = document.createElement('div');
        div.className = `challenge-item ${ch.completed ? 'completed' : ''}`;
        div.innerHTML = `
            <span class="challenge-icon">${ch.emoji}</span>
            <div class="challenge-info">
                <div class="challenge-name">${ch.name}</div>
                <div class="challenge-desc">${ch.desc}</div>
            </div>
            <div class="challenge-progress">
                <div class="challenge-progress-bar">
                    <div class="challenge-progress-fill" style="width: ${ch.progress}%"></div>
                </div>
                <span class="challenge-progress-text">${ch.completed ? '✅' : Math.round(ch.progress) + '%'}</span>
                <span class="challenge-reward">💎 ${ch.reward}</span>
            </div>
        `;
        list.appendChild(div);
    });
}

// ===== ACHIEVEMENTS =====
function checkAchievements() {
    const today = new Date().toDateString();
    const todayDrinks = appData.drinks.filter(d => new Date(d.time).toDateString() === today);
    const total = appData.current;
    const count = todayDrinks.length;
    const percent = (total / appData.goal) * 100;
    const hasMorning = todayDrinks.some(d => new Date(d.time).getHours() < 10);
    const hasNight = todayDrinks.some(d => new Date(d.time).getHours() >= 22);
    const isWeekend = [0, 6].includes(new Date().getDay());
    const todayReached = total >= appData.goal;

    let newUnlock = false;

    appData.achievements.forEach(ach => {
        if (ach.unlocked) return;
        let shouldUnlock = false;

        switch (ach.type) {
            case 'count': shouldUnlock = count >= ach.threshold; break;
            case 'cups': shouldUnlock = count >= ach.threshold; break;
            case 'percent': shouldUnlock = percent >= ach.threshold; break;
            case 'morning': shouldUnlock = hasMorning; break;
            case 'night': shouldUnlock = hasNight; break;
            case 'streak': shouldUnlock = appData.streak >= ach.threshold; break;
            case 'weekend': shouldUnlock = isWeekend && todayReached; break;
        }

        if (shouldUnlock) {
            ach.unlocked = true;
            appData.coins += ach.reward;
            newUnlock = true;
            showAchievementUnlock(ach);
        }
    });

    if (newUnlock) saveData();
}

function showAchievementUnlock(ach) {
    getEl('unlock-emoji').textContent = ach.emoji;
    getEl('unlock-title').textContent = ach.name;
    getEl('unlock-desc').textContent = ach.desc;
    getEl('unlock-coins').textContent = ach.reward;
    openModal('achievement');
    playSound('achievement');
    vibrate([100, 50, 100, 50, 200]);
    launchConfetti(40);
}

function renderAchievements() {
    const grid = getEl('achievements-grid');
    grid.innerHTML = '';

    appData.achievements.forEach(ach => {
        const div = document.createElement('div');
        div.className = `achievement-item ${ach.unlocked ? 'unlocked' : 'locked'}`;
        div.title = ach.desc;
        div.innerHTML = `
            <span class="achievement-emoji">${ach.emoji}</span>
            <span class="achievement-name">${ach.name}</span>
        `;
        grid.appendChild(div);
    });
}

// ===== REWARDS =====
function renderRewards() {
    const grid = getEl('rewards-grid');
    grid.innerHTML = '';

    REWARDS.forEach(reward => {
        const owned = appData.accessories.includes(reward.id);
        const equipped = appData.equippedAccessory === reward.id;

        const div = document.createElement('div');
        div.className = `reward-item ${owned ? 'owned' : ''} ${!owned && appData.coins < reward.price ? 'locked' : ''}`;

        let btnHtml = '';
        if (equipped) {
            btnHtml = `<button class="reward-btn equipped" disabled>✅ Equipado</button>`;
        } else if (owned) {
            btnHtml = `<button class="reward-btn equip" data-id="${reward.id}">👕 Equipar</button>`;
        } else {
            btnHtml = `<button class="reward-btn buy" data-id="${reward.id}" ${appData.coins < reward.price ? 'disabled' : ''}>
                💎 ${reward.price}
            </button>`;
        }

        div.innerHTML = `
            <span class="reward-emoji">${reward.emoji}</span>
            <span class="reward-name">${reward.name}</span>
            ${btnHtml}
        `;

        // Event listeners for buttons
        const btn = div.querySelector('button:not([disabled])');
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = btn.dataset.id;
                if (btn.classList.contains('buy')) {
                    const r = REWARDS.find(x => x.id === id);
                    if (appData.coins >= r.price) {
                        appData.coins -= r.price;
                        appData.accessories.push(id);
                        appData.equippedAccessory = id;
                        saveData();
                        renderRewards();
                        updateUI();
                        showToast('🛒', `Comprou: ${r.name}!`);
                        playSound('buy');
                        vibrate([50, 100]);
                    }
                } else if (btn.classList.contains('equip')) {
                    appData.equippedAccessory = id;
                    saveData();
                    renderRewards();
                    showToast('👕', 'Equipado!');
                    playSound('click');
                }
            });
        }

        grid.appendChild(div);
    });
}

// ===== STATS =====
function renderStats(period) {
    const chartBars = getEl('chart-bars');
    const chartLabels = getEl('chart-labels');
    const summary = getEl('stats-summary');

    chartBars.innerHTML = '';
    chartLabels.innerHTML = '';
    summary.innerHTML = '';

    const now = new Date();
    const data = [];
    const labels = [];

    if (period === 'week') {
        for (let i = 6; i >= 0; i--) {
            const d = new Date(now);
            d.setDate(d.getDate() - i);
            const dayStr = d.toDateString();
            const dayDrinks = appData.drinks.filter(x => new Date(x.time).toDateString() === dayStr);
            const total = dayDrinks.reduce((s, x) => s + x.amount, 0);
            data.push(total);
            labels.push(d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', ''));
        }
    } else {
        for (let i = 6; i >= 0; i--) {
            const d = new Date(now);
            d.setDate(d.getDate() - i * 5);
            const start = new Date(d);
            start.setHours(0, 0, 0, 0);
            const end = new Date(d);
            end.setDate(end.getDate() + 4);
            end.setHours(23, 59, 59, 999);
            const weekDrinks = appData.drinks.filter(x => {
                const t = new Date(x.time);
                return t >= start && t <= end;
            });
            const total = weekDrinks.reduce((s, x) => s + x.amount, 0);
            data.push(total);
            labels.push(`${start.getDate()}/${start.getMonth() + 1}`);
        }
    }

    const maxVal = Math.max(...data, appData.goal);

    data.forEach((val, i) => {
        const pct = maxVal > 0 ? (val / maxVal) * 100 : 0;
        const reached = val >= appData.goal;

        const wrapper = document.createElement('div');
        wrapper.className = 'chart-bar-wrapper';
        wrapper.innerHTML = `
            <span class="chart-bar-value">${val > 0 ? Math.round(val / 1000 * 10) / 10 + 'L' : ''}</span>
            <div class="chart-bar ${reached ? 'goal-reached' : ''}" style="height: ${Math.max(pct, 4)}%"></div>
        `;
        chartBars.appendChild(wrapper);

        const label = document.createElement('div');
        label.className = 'chart-label';
        label.textContent = labels[i];
        chartLabels.appendChild(label);
    });

    // Summary
    const totalWeek = data.reduce((s, v) => s + v, 0);
    const avgDay = Math.round(totalWeek / data.length);
    const bestDay = Math.max(...data);
    const daysReached = data.filter(v => v >= appData.goal).length;

    summary.innerHTML = `
        <div class="stats-summary-item">
            <div class="stats-summary-value">${Math.round(totalWeek / 1000 * 10) / 10}L</div>
            <div class="stats-summary-label">Total</div>
        </div>
        <div class="stats-summary-item">
            <div class="stats-summary-value">${avgDay}ml</div>
            <div class="stats-summary-label">Média</div>
        </div>
        <div class="stats-summary-item">
            <div class="stats-summary-value">${Math.round(bestDay / 1000 * 10) / 10}L</div>
            <div class="stats-summary-label">Recorde</div>
        </div>
        <div class="stats-summary-item">
            <div class="stats-summary-value">${daysReached}</div>
            <div class="stats-summary-label">Metas</div>
        </div>
    `;
}

// ===== HISTORY =====
function renderHistory() {
    const timeline = getEl('history-timeline');
    const todayDrinks = appData.drinks.filter(d =>
        new Date(d.time).toDateString() === new Date().toDateString()
    ).sort((a, b) => new Date(b.time) - new Date(a.time));

    if (todayDrinks.length === 0) {
        timeline.innerHTML = '<p class="empty-history">Ainda não bebeu nada hoje! 😴</p>';
        return;
    }

    timeline.innerHTML = '';
    todayDrinks.slice(0, 10).forEach(drink => {
        const time = new Date(drink.time);
        const timeStr = time.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

        const item = document.createElement('div');
        item.className = 'history-item';
        item.innerHTML = `
            <span class="history-emoji">${drink.emoji}</span>
            <div class="history-info">
                <div class="history-amount">+${drink.amount} ml</div>
                <div class="history-time">${timeStr}</div>
            </div>
        `;
        timeline.appendChild(item);
    });
}

// ===== SETTINGS =====
function openSettings() {
    getEl('settings-name').value = appData.name;
    getEl('settings-goal').value = appData.goal;
    getEl('reminders-toggle').checked = appData.reminders;
    getEl('sound-toggle').checked = appData.sound;
    getEl('vibration-toggle').checked = appData.vibration;

    // Render mascot selector in settings
    const mascotSelector = getEl('settings-mascot-selector');
    mascotSelector.innerHTML = '';
    Object.entries(MASCOTS).forEach(([key, m]) => {
        const div = document.createElement('div');
        div.className = `mascot-option ${appData.mascot === key ? 'active' : ''}`;
        div.dataset.mascot = key;
        div.innerHTML = `<span class="mascot-preview">${m.emoji}</span><span>${m.name}</span>`;
        mascotSelector.appendChild(div);
    });

    // Render theme selector
    document.querySelectorAll('#theme-selector .theme-option').forEach(o => {
        o.classList.toggle('active', o.dataset.theme === appData.theme);
    });

    openModal('settings');
}

// ===== MODALS =====
function openModal(name) {
    modals[name].classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeAllModals() {
    Object.values(modals).forEach(m => m.classList.remove('active'));
    document.body.style.overflow = '';
}

// ===== REMINDERS =====
let lastReminder = 0;
function checkReminders() {
    if (!appData.reminders) return;
    const now = Date.now();
    if (now - lastReminder < 3600000) return;

    const hour = new Date().getHours();
    if (hour < 7 || hour > 22) return;

    const today = new Date().toDateString();
    const todayDrinks = appData.drinks.filter(d => new Date(d.time).toDateString() === today);
    const lastDrink = todayDrinks[todayDrinks.length - 1];

    if (!lastDrink) {
        if (hour >= 9) {
            showToast('💧', 'Bora beber água!');
            playSound('click');
            vibrate(100);
            lastReminder = now;
        }
        return;
    }

    const minsSinceLastDrink = (now - new Date(lastDrink.time).getTime()) / 60000;

    if (minsSinceLastDrink > 90) {
        const messages = [
            'Hmm, faz tempo que não bebe água! 💧',
            'Seu corpo está pedindo água! 🌊',
            'Vamos lá, um golezinho? 🥤',
            'Hidratação é importante! 💙',
            'Seu mascote está com sede! 🥺'
        ];
        showToast('💧', messages[Math.floor(Math.random() * messages.length)]);
        playSound('click');
        vibrate(100);
        lastReminder = now;
    }
}

// ===== TOAST =====
let toastTimeout;
function showToast(emoji, message) {
    const toast = getEl('toast');
    getEl('toast-icon').textContent = emoji;
    getEl('toast-message').textContent = message;

    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ===== CONFETTI =====
function launchConfetti(count = 50) {
    const container = getEl('confetti-container');
    const colors = ['#00B4D8', '#FF6B6B', '#FFE66D', '#06D6A0', '#FFD166', '#FF99C8', '#A0C4FF', '#9B5DE5', '#F15BB5'];

    for (let i = 0; i < count; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + '%';
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDelay = Math.random() * 2 + 's';
        piece.style.animationDuration = (2 + Math.random() * 2) + 's';
        piece.style.width = (8 + Math.random() * 8) + 'px';
        piece.style.height = (8 + Math.random() * 8) + 'px';
        container.appendChild(piece);

        setTimeout(() => piece.remove(), 4000);
    }
}

// ===== SERVICE WORKER =====
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('service-worker.js').catch(() => {});
}

// ===== START =====
document.addEventListener('DOMContentLoaded', init);

