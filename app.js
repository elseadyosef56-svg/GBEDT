/**
 * YST PRO MAX | CORE ENGINE v4.0
 * Multi-language, Calendar, Focus Mode, Advanced Notifications
 */

const STATE = {
    user: { name: '', firstLaunch: true },
    tasks: [],
    settings: {
        soundEnabled: true,
        aiGreeting: true,
        themeColor: '#4CBCC2',
        cardStyle: 'glass',
        themeMode: 'light',
        installPromptDismissed: false
    },
    lang: 'en',
    filter: 'all' // 'all' | 'active' | 'completed'
};

const DB_KEY = 'YST_PRO_MAX_DB';

const UI = {
    selectedDate: null,
    calendarYear: new Date().getFullYear()
};

const I18N = {
    en: {
        onboardingTitle: 'Welcome to Elite',
        onboardingDesc: 'Elevate your productivity with Apple-level precision. What shall we call you?',
        namePlaceholder: 'Enter your name',
        homeWelcome: 'Welcome back',
        homeSub: 'Here is your plan for today.',
        useDemoConfirm: 'Firebase is not configured. Use a demo sign-in?',
        demoSignedIn: 'Signed in (demo)',
        demoSignedOut: 'Signed out (demo)',
        useDemo: 'Use demo sign-in',
        todayTasks: 'Today',
        doneToday: 'Done',
        quickAdd: 'Quick Add',
        settingsTitle: 'App Preferences',
        settingsSounds: 'Sounds Engine',
        settingsGreetings: 'AI Greetings',
        settingsLanguage: 'Language',
        settingsTheme: 'Theme Mode',
        navHome: 'Home',
        navCalendar: 'Calendar',
        navFocus: 'Focus',

        navSettings: 'Settings',
        taskCreateTitle: 'Create New Task',
        taskTitlePlaceholder: 'What needs to be done?',
        taskTimeLabel: 'Set Time',
        taskPriorityLabel: 'Priority',
        priorityMed: 'Medium',
        priorityHigh: 'Urgent',
        priorityLow: 'Low',
        taskDateLabel: 'Date',
        taskDurationLabel: 'Duration (min)',
        taskCreateAction: 'Schedule Mission',
        focusTitle: 'Focus Mode',
        focusPhaseWork: 'Deep Work',
        focusPhaseBreak: 'Recharge',
        focusStart: 'Start',
        focusPause: 'Pause',
        focusReset: 'Reset',
        focusPresets: 'Presets',
        installTitle: 'Install Smart Day Planner',
        installDesc: 'Get faster access with offline support.',
        installLater: 'Later',
        installNow: 'Install',
        resetAll: 'Reset All Data',
        taskScheduled: 'Task scheduled',
        taskNeedsTitle: 'Add a task title',
        taskNeedsTime: 'Pick a time',
        taskAddedFor: 'Task added for',
        todayLabel: 'Today',
        durationUnit: 'min',
        taskReminderTitle: 'Task Reminder',
        taskReminderBody: 'Time to start:',
        noTasks: 'No tasks for this day.',
        filterAll: 'All',
        filterActive: 'Active',
        filterCompleted: 'Completed',
        searchPlaceholder: 'Search tasks',
        profileSaved: 'Profile saved',
        profileCleared: 'Profile cleared',
        signInGoogle: 'Sign in with Google',
        signInApple: 'Sign in with Apple',
        signOut: 'Sign out',
        save: 'Save',
        clear: 'Clear',
        cancel: 'Cancel',
        edit: 'Edit',
        splashTitle: 'Ratteb Yawmi',
        splashDesc: 'Organize your day smarter',
        signedInAs: 'Signed in as',
        installAvailable: 'App install available',
        installed: 'Installed successfully',
        signInFailed: 'Sign-in failed',
        firebaseHint: 'Paste your Firebase config (web) here to enable Google/Apple sign-in.',
        loadConfig: 'Load & Init',
        iosInstallHint: 'To install on iPhone: tap Share → Add to Home Screen.',
    },
    ar: {
        onboardingTitle: 'مرحبًا بك في Elite',
        onboardingDesc: 'ارتقِ بإنتاجيتك بدقة عالية. ما الاسم الذي نُخاطبك به؟',
        namePlaceholder: 'اكتب اسمك',
        homeWelcome: 'مرحبًا بعودتك',
        homeSub: 'هذه خطتك لليوم.',
        useDemoConfirm: 'Firebase غير مهيأ. هل تريد تسجيل الدخول كحساب تجريبي؟',
        demoSignedIn: 'تم تسجيل الدخول (تجريبي)',
        demoSignedOut: 'تم تسجيل الخروج (تجريبي)',
        useDemo: 'تسجيل دخول تجريبي',
        todayTasks: 'مهام اليوم',
        doneToday: 'منجزة',
        quickAdd: 'إضافة سريعة',
        settingsTitle: 'تفضيلات التطبيق',
        settingsSounds: 'الأصوات',
        settingsGreetings: 'تحيات ذكية',
        settingsLanguage: 'اللغة',
        settingsTheme: 'وضع المظهر',
        navHome: 'الرئيسية',
        navCalendar: 'التقويم',
        navFocus: 'التركيز',

        navSettings: 'الإعدادات',
        taskCreateTitle: 'إضافة مهمة جديدة',
        taskTitlePlaceholder: 'ما الذي يجب إنجازه؟',
        taskTimeLabel: 'وقت المهمة',
        taskPriorityLabel: 'الأهمية',
        priorityMed: 'متوسطة',
        priorityHigh: 'عاجلة',
        priorityLow: 'منخفضة',
        taskDateLabel: 'التاريخ',
        taskDurationLabel: 'المدة (دقيقة)',
        taskCreateAction: 'جدولة المهمة',
        focusTitle: 'وضع التركيز',
        focusPhaseWork: 'تركيز عميق',
        focusPhaseBreak: 'استراحة',
        focusStart: 'ابدأ',
        focusPause: 'إيقاف مؤقت',
        focusReset: 'إعادة ضبط',
        focusPresets: 'الإعدادات السريعة',
        installTitle: 'ثبّت Smart Day Planner',
        installDesc: 'وصول أسرع مع دعم العمل دون اتصال.',
        installLater: 'لاحقًا',
        installNow: 'تثبيت',
        resetAll: 'إعادة ضبط البيانات',
        taskScheduled: 'تمت جدولة المهمة',
        taskNeedsTitle: 'اكتب عنوان المهمة',
        taskNeedsTime: 'اختر وقتًا',
        taskAddedFor: 'تمت إضافة مهمة بتاريخ',
        todayLabel: 'اليوم',
        durationUnit: 'د',
        taskReminderTitle: 'تذكير مهمة',
        taskReminderBody: 'حان وقت:',
        noTasks: 'لا توجد مهام لهذا اليوم.',
        filterAll: 'الكل',
        filterActive: 'نشطة',
        filterCompleted: 'مكتملة',
        searchPlaceholder: 'ابحث في المهام',
        profileSaved: 'تم حفظ الملف الشخصي',
        profileCleared: 'تمت إزالة الملف',
        signInGoogle: 'تسجيل الدخول عبر Google',
        signInApple: 'تسجيل الدخول عبر Apple',
        signOut: 'تسجيل الخروج',
        save: 'حفظ',
        clear: 'إزالة',
        cancel: 'إلغاء',
        edit: 'تعديل',
        splashTitle: 'رتّب يومي',
        splashDesc: 'نظّم يومك بذكاء',
        signedInAs: 'تم تسجيل الدخول باسم',
        installAvailable: 'التثبيت متاح',
        installed: 'تم التثبيت',
        signInFailed: 'فشل تسجيل الدخول',
        firebaseHint: 'ألصق تكوين Firebase (web) هنا لتمكين تسجيل الدخول عبر Google/Apple.',
        loadConfig: 'تحميل وتفعيل',
        iosInstallHint: 'لتثبيت على الآيفون: اضغط مشاركة → أضف إلى الشاشة الرئيسية.',
    }
};

const AI_PHRASES = {
    en: {
        morning: [
            'Good morning! Ready to conquer your goals?',
            'Rise and shine, it\'s a new opportunity to be better.',
            'Mornings are for champions. Let\'s start strong.',
            'Your future self will thank you for today\'s effort.'
        ],
        afternoon: [
            'Good afternoon! Keep that momentum going.',
            'Stay focused, you\'re doing great things.',
            'Halfway through! Let\'s finish the day victory-style.',
            'Energy check! You\'ve got this.'
        ],
        evening: [
            'Good evening. Time to review your wins.',
            'Wind down, but don\'t lose sight of tomorrow.',
            'Success is built one evening at a time.',
            'Reflect, relax, and prepare for greatness.'
        ]
    },
    ar: {
        morning: [
            'صباح الخير! جاهز لإنجاز أهدافك؟',
            'بداية جديدة لنتقدّم خطوة إضافية.',
            'الصباح للأبطال، لننطلق بقوة.',
            'ذاتك المستقبلية ستشكرك على جهد اليوم.'
        ],
        afternoon: [
            'نهارك سعيد! استمر بالزخم.',
            'حافظ على تركيزك، أنت تصنع فرقًا.',
            'اقتربنا من النهاية! لنختم اليوم بقوة.',
            'طاقة اليوم ممتازة، واصل.'
        ],
        evening: [
            'مساء الخير. وقت مراجعة إنجازاتك.',
            'اهدأ قليلًا، لكن لا تفقد رؤية الغد.',
            'النجاح يُبنى مساءً خطوة خطوة.',
            'استرخِ واستعد ليوم رائع.'
        ]
    }
};

const GREETINGS = {
    en: {
        morning: 'Good morning',
        afternoon: 'Good afternoon',
        evening: 'Good evening'
    },
    ar: {
        morning: 'صباح الخير',
        afternoon: 'نهارك سعيد',
        evening: 'مساء الخير'
    }
};

const MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
};

const WEEKDAYS = {
    en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    ar: ['اثن', 'ثلث', 'أرب', 'خمي', 'جمع', 'سبت', 'أحد']
};

let deferredInstallPrompt = null;
let alarmIntervalId = null;
let audioCtx = null;
let GLOBAL_HANDLERS_ATTACHED = false; // idempotency guard for attachGlobalHandlers

// global error capture to help diagnose "buttons not working" runtime issues
const ERROR_LOG = [];
window.addEventListener('error', (e) => {
    const msg = e.message || (e.error && e.error.message) || 'Runtime error';
    console.error('Uncaught error:', e.error || e.message, e);
    ERROR_LOG.push({ type: 'error', msg, stack: e.error?.stack || null, time: Date.now() });
    showToast(`Error: ${msg}`);
});
window.addEventListener('unhandledrejection', (e) => {
    const msg = e.reason?.message || String(e.reason || 'Unknown');
    console.error('Unhandled promise rejection:', e.reason);
    ERROR_LOG.push({ type: 'unhandledrejection', msg, data: e.reason, time: Date.now() });
    showToast(`Promise rej: ${msg}`);
});

function createDebugWidget() {
    // only show when ?debug=1 or localStorage.debug is set
    const params = new URLSearchParams(location.search);
    if (!(params.get('debug') === '1' || localStorage.getItem('debug') === '1')) return;

    const btn = document.createElement('button');
    btn.textContent = 'Debug';
    btn.style.position = 'fixed';
    btn.style.right = '12px';
    btn.style.bottom = '80px';
    btn.style.zIndex = '9999';
    btn.className = 'ghost-btn';
    btn.addEventListener('click', () => {
        const problems = checkBindings();
        const lines = [];
        lines.push('Bindings: ' + (problems.length ? ('Issues: ' + problems.join(', ')) : 'OK'));
        lines.push('Errors: ' + (ERROR_LOG.length ? ERROR_LOG.map(e => e.msg).join(' | ') : 'None'));
        alert(lines.join('\n'));
    });
    document.body.appendChild(btn);
}

function checkBindings() {
    // quick diagnostic to ensure critical buttons exist and handlers are attached
    const problems = [];
    const badge = document.getElementById('installBadge');
    if (!badge) problems.push('installBadge missing');
    const profileBtn = document.getElementById('profileBtn') || document.querySelector('button[aria-label="Profile"]');
    if (!profileBtn) problems.push('profile button missing');
    const nav = document.querySelectorAll('.nav-item');
    if (!nav || nav.length === 0) problems.push('navigation items missing');
    const filters = document.querySelectorAll('.filter-btn');
    if (!filters || filters.length === 0) problems.push('filter buttons missing');

    if (problems.length) {
        console.warn('Binding problems detected:', problems);
        showToast('Some UI elements missing or not bound. Check console.');
    } else {
        console.info('All critical UI elements present');
    }
    return problems;
}

const POMODORO = {
    workMinutes: 25,
    breakMinutes: 5,
    remainingSec: 25 * 60,
    running: false,
    phase: 'work',
    intervalId: null
};

// --- CORE BOOT ---
document.addEventListener('DOMContentLoaded', async () => {
    loadData();
    showSplashIfNeeded();
    UI.selectedDate = UI.selectedDate || getTodayStr();
    UI.calendarYear = new Date().getFullYear();
    setupCore();
    initHaptics();
    bindInstallPrompt();
    bindCalendarClick();
    attachGlobalHandlers();
    createDebugWidget();
    // small diagnostic: check bindings after initial attach
    const pb = checkBindings();
    if (pb.length === 0) {
        console.info('UI handlers attached');
        // brief ready toast so the user sees app is interactive after fixes
        showToast('Ready');
    } else {
        console.warn('Binding issues detected on startup:', pb);
        showSelfTestReport(pb);
    }
});

function showSelfTestReport(problems) {
    // create overlay with problem details and allow copying error log
    const existing = document.getElementById('selfTestReport');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'selfTestReport';
    overlay.style.position = 'fixed';
    overlay.style.left = '0';
    overlay.style.top = '0';
    overlay.style.right = '0';
    overlay.style.bottom = '0';
    overlay.style.background = 'rgba(0,0,0,0.6)';
    overlay.style.display = 'flex';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';
    overlay.style.zIndex = '99999';

    const card = document.createElement('div');
    card.style.maxWidth = '700px';
    card.style.width = '90%';
    card.style.background = 'white';
    card.style.padding = '20px';
    card.style.borderRadius = '12px';
    card.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';

    const title = document.createElement('h3');
    title.textContent = 'Diagnostic Report — Issues found';
    title.style.marginTop = '0';
    card.appendChild(title);

    const list = document.createElement('ul');
    problems.forEach(p => {
        const li = document.createElement('li');
        li.textContent = p;
        list.appendChild(li);
    });
    card.appendChild(list);

    const errTitle = document.createElement('div');
    errTitle.style.marginTop = '10px';
    errTitle.style.fontWeight = '600';
    errTitle.textContent = 'Recent errors (if any):';
    card.appendChild(errTitle);

    const pre = document.createElement('pre');
    pre.style.maxHeight = '180px';
    pre.style.overflow = 'auto';
    pre.style.background = '#f6f6f6';
    pre.style.padding = '10px';
    pre.style.borderRadius = '6px';
    pre.textContent = (typeof ERROR_LOG !== 'undefined' && ERROR_LOG.length) ? ERROR_LOG.map(e => `${new Date(e.time).toLocaleString()}: ${e.type} - ${e.msg}`).join('\n') : 'None';
    card.appendChild(pre);

    const row = document.createElement('div');
    row.style.display = 'flex';
    row.style.gap = '10px';
    row.style.marginTop = '12px';

    const copyBtn = document.createElement('button');
    copyBtn.className = 'ghost-btn';
    copyBtn.textContent = 'Copy Report';
    copyBtn.addEventListener('click', () => {
        const text = `Problems:\n${problems.join('\n')}\n\nErrors:\n${pre.textContent}`;
        try { navigator.clipboard.writeText(text); showToast('Report copied'); } catch (e) { prompt('Copy the report:', text); }
    });
    row.appendChild(copyBtn);

    const closeBtn = document.createElement('button');
    closeBtn.className = 'primary-btn';
    closeBtn.textContent = 'Close';
    closeBtn.addEventListener('click', () => overlay.remove());
    row.appendChild(closeBtn);

    card.appendChild(row);
    overlay.appendChild(card);
    document.body.appendChild(overlay);
}

function setupCore() {
    applyThemeMode();
    applyLanguage();
    syncSettingsUI();

    if (STATE.user.firstLaunch) {
        showOnboarding();
        return;
    }

    renderAIHeader();
    updateAuthUI();
    renderTasks();
    // make sure chat elements honour i18n placeholders
    const chatInput = document.getElementById('chatInput');
    if (chatInput) chatInput.placeholder = t('chatPlaceholder');
    const iosHint = document.getElementById('iosInstallHint');
    if (iosHint) iosHint.textContent = t('iosInstallHint');


    // update install badge visibility per prompt state
    const badge = document.getElementById('installBadge');
    if (badge && deferredInstallPrompt) badge.classList.add('visible');
    renderCalendar(UI.calendarYear);
    startAlarmObserver();
    registerSW();
}

// --- LANGUAGE ---
function t(key) {
    return (I18N[STATE.lang] && I18N[STATE.lang][key]) || I18N.en[key] || key;
}

function applyLanguage() {
    const dir = STATE.lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = STATE.lang;
    document.documentElement.dir = dir;
    document.body.setAttribute('dir', dir);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        el.textContent = t(el.dataset.i18n);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        el.placeholder = t(el.dataset.i18nPlaceholder);
    });

    const todayLabel = document.getElementById('homeDateLabel');
    if (todayLabel) {
        todayLabel.textContent = formatDateLabel(UI.selectedDate || getTodayStr());
    }

    renderAIHeader();
    renderCalendar(UI.calendarYear);
    renderTasks();
    updatePomodoroUI();
}

function setLanguage(lang) {
    STATE.lang = lang;
    saveData();
    applyLanguage();
}

// --- THEME ---
function applyThemeMode() {
    const mode = STATE.settings.themeMode || 'light';
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = mode === 'dark' || (mode === 'system' && prefersDark);
    document.body.setAttribute('data-theme', isDark ? 'dark' : 'light');

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
        metaTheme.setAttribute('content', isDark ? '#000000' : STATE.settings.themeColor);
    }
}

function setThemeMode(mode) {
    STATE.settings.themeMode = mode;
    saveData();
    applyThemeMode();
}

if (window.matchMedia) {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener('change', () => {
        if (STATE.settings.themeMode === 'system') {
            applyThemeMode();
        }
    });
}

function syncSettingsUI() {
    const langSelect = document.getElementById('langSelect');
    if (langSelect) {
        langSelect.value = STATE.lang || 'en';
    }

    const themeSelect = document.getElementById('themeSelect');
    if (themeSelect) {
        themeSelect.value = STATE.settings.themeMode || 'light';
    }

    const soundToggle = document.getElementById('soundToggle');
    if (soundToggle) {
        soundToggle.checked = !!STATE.settings.soundEnabled;
    }

    const aiToggle = document.getElementById('aiToggle');
    if (aiToggle) {
        aiToggle.checked = !!STATE.settings.aiGreeting;
    }
}

// --- AI GREETING ENGINE ---
function renderAIHeader() {
    const greetEl = document.getElementById('aiGreetText');
    const subEl = document.getElementById('aiSubText');
    if (!greetEl || !subEl) return;

    const hour = new Date().getHours();
    let timeKey = 'evening';
    if (hour >= 5 && hour < 12) timeKey = 'morning';
    else if (hour >= 12 && hour < 18) timeKey = 'afternoon';

    const greetingPrefix = GREETINGS[STATE.lang][timeKey];
    const punctuation = STATE.lang === 'ar' ? '،' : ',';
    const displayName = STATE.user.name || (STATE.lang === 'ar' ? 'صديقنا' : 'User');
    greetEl.textContent = `${greetingPrefix}${punctuation} ${displayName}`;

    // prefer custom greeting if provided
    if (STATE.user && STATE.user.customGreeting && STATE.user.customGreeting.trim()) {
        subEl.textContent = STATE.user.customGreeting;
    } else if (STATE.settings.aiGreeting) {
        const phraseSet = AI_PHRASES[STATE.lang][timeKey];
        subEl.textContent = phraseSet[Math.floor(Math.random() * phraseSet.length)];
    } else {
        subEl.textContent = '';
    }

    const welcomeEl = document.getElementById('homeWelcome');
    if (welcomeEl) {
        welcomeEl.textContent = STATE.user.name ? `${t('homeWelcome')}${punctuation} ${STATE.user.name}` : t('homeWelcome');
    }
}

// --- TASK MANAGEMENT ---
function addTask() {
    const titleInput = document.getElementById('taskTitle');
    const descInput = document.getElementById('taskDesc');
    const timeInput = document.getElementById('taskTime');
    const dateInput = document.getElementById('taskDate');
    const durationInput = document.getElementById('taskDuration');
    const priorityInput = document.getElementById('taskPrio');
    const reminderInput = document.getElementById('taskReminder');
    const tagsInput = document.getElementById('taskTags');

    const title = titleInput.value.trim();
    const description = descInput.value.trim();
    const time = timeInput.value;
    const date = dateInput.value || getTodayStr();
    const duration = parseInt(durationInput.value, 10) || 30;
    const priority = priorityInput.value;
    const reminder = !!reminderInput.checked;
    const tags = tagsInput.value.split(',').map(s => s.trim()).filter(Boolean);

    if (!title) {
        showToast(t('taskNeedsTitle'));
        return;
    }

    if (!time) {
        showToast(t('taskNeedsTime'));
        return;
    }

    const newTask = {
        id: Date.now(),
        title,
        description,
        time,
        date,
        duration,
        priority,
        tags,
        reminder,
        completed: false,
        notified: false,
        preNotified: false,
        createdAt: Date.now()
    };

    STATE.tasks.push(newTask);
    saveData();
    renderTasks();
    renderCalendar(UI.calendarYear);
    closeSheet('taskSheet');
    playFeedbackSound('add');
    showToast(`${t('taskScheduled')}`);

    titleInput.value = '';
    descInput.value = '';
    timeInput.value = '';
    durationInput.value = '';
    tagsInput.value = '';
    if (reminderInput) reminderInput.checked = false;
}

function renderTasks() {
    const list = document.getElementById('homeTaskList');
    if (!list) return;

    const date = UI.selectedDate || getTodayStr();
    const filter = STATE.filter || 'all';
    const search = (document.getElementById('taskSearch') || { value: '' }).value.trim().toLowerCase();

    let tasksForDate = STATE.tasks
        .filter(task => (task.date || getTodayStr()) === date)
        .sort((a, b) => a.time.localeCompare(b.time));

    // Apply filter
    if (filter === 'active') tasksForDate = tasksForDate.filter(t => !t.completed);
    if (filter === 'completed') tasksForDate = tasksForDate.filter(t => t.completed);

    // Apply search
    if (search) {
        tasksForDate = tasksForDate.filter(t => (t.title + ' ' + (t.description || '') + ' ' + (t.tags || []).join(' ')).toLowerCase().includes(search));
    }

    list.innerHTML = '';
    const fragment = document.createDocumentFragment();

    if (tasksForDate.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'glass-card';
        empty.textContent = t('noTasks');
        fragment.appendChild(empty);
    } else {
        tasksForDate.forEach(task => {
            const item = document.createElement('div');
            item.className = `task-item fade-in ${task.completed ? 'completed' : ''}`;
            item.setAttribute('draggable', 'true');
            item.dataset.id = task.id;

            // click on check toggles
            const check = document.createElement('div');
            check.className = 'check-container';
            check.innerHTML = task.completed ? '&#10003;' : '';
            check.onclick = (e) => { e.stopPropagation(); toggleTask(task.id); };

            const content = document.createElement('div');
            content.style.flex = '1';
            content.innerHTML = `
                <div class="task-title">${escapeHtml(task.title)}</div>
                ${task.description ? `<div class="task-desc">${escapeHtml(task.description)}</div>` : ''}
                <div class="task-meta">
                    <span>${task.time}</span>
                    <span class="task-badge">${formatDuration(task.duration)}</span>
                    <span class="task-badge">${getPriorityLabel(task.priority)}</span>
                </div>
            `;

            const tagsWrap = document.createElement('div');
            tagsWrap.className = 'task-tags';
            (task.tags || []).forEach(tag => {
                const tspan = document.createElement('span');
                tspan.className = 'tag';
                tspan.textContent = tag;
                tagsWrap.appendChild(tspan);
            });
            if (task.tags && task.tags.length) content.appendChild(tagsWrap);

            const editBtn = document.createElement('button');
            editBtn.className = 'ghost-btn';
            editBtn.textContent = t('edit');
            editBtn.onclick = (e) => { e.stopPropagation(); openEditTask(task.id); };

            const delBtn = document.createElement('div');
            delBtn.className = 'delete-btn';
            delBtn.innerHTML = '&times;';
            delBtn.onclick = (e) => { e.stopPropagation(); deleteTask(task.id); };

            item.appendChild(check);
            item.appendChild(content);
            item.appendChild(editBtn);
            item.appendChild(delBtn);

            // drag handlers
            item.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', String(task.id));
                item.classList.add('dragging');
            });
            item.addEventListener('dragend', () => {
                item.classList.remove('dragging');
            });

            item.addEventListener('dragover', (e) => {
                e.preventDefault();
            });

            item.addEventListener('drop', (e) => {
                e.preventDefault();
                const draggedId = Number(e.dataTransfer.getData('text/plain'));
                const targetId = Number(item.dataset.id);
                reorderTask(draggedId, targetId);
            });

            fragment.appendChild(item);
        });
    }

    list.appendChild(fragment);
    updateHomeSummary(tasksForDate, date);
}

function updateHomeSummary(tasksForDate, date) {
    const todayCount = document.getElementById('todayCount');
    const doneCount = document.getElementById('doneCount');
    const dateLabel = document.getElementById('homeDateLabel');

    if (todayCount) todayCount.textContent = tasksForDate.length.toString();
    if (doneCount) doneCount.textContent = tasksForDate.filter(t => t.completed).length.toString();
    if (dateLabel) dateLabel.textContent = formatDateLabel(date);
    updateHero(tasksForDate);
}

function updateHero(tasksForDate) {
    const todayDateEl = document.getElementById('todayDate');
    const homeWelcomeEl = document.getElementById('homeWelcome');
    const progressEl = document.getElementById('homeProgress');

    const today = getTodayStr();
    if (todayDateEl) todayDateEl.textContent = new Intl.DateTimeFormat(STATE.lang, { weekday: 'short', month: 'short', day: 'numeric' }).format(parseLocalDate(today));

    if (homeWelcomeEl) {
        const name = STATE.user.name || '';
        homeWelcomeEl.textContent = name ? `${t('homeWelcome')}, ${name}` : t('homeWelcome');
    }

    if (progressEl && tasksForDate) {
        const total = tasksForDate.length || 1;
        const done = tasksForDate.filter(t => t.completed).length;
        const pct = Math.round((done / total) * 100);
        progressEl.style.background = `conic-gradient(var(--primary) ${pct}%, rgba(0,0,0,0.04) ${pct}% )`;
    }
}

function toggleTask(id) {
    const task = STATE.tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveData();
        renderTasks();
        if (task.completed) {
            playFeedbackSound('complete');
            vibrate(40);
        }
    }
}

function deleteTask(id) {
    STATE.tasks = STATE.tasks.filter(t => t.id !== id);
    saveData();
    renderTasks();
    renderCalendar(UI.calendarYear);
}

function reorderTask(draggedId, targetId) {
    const dIdx = STATE.tasks.findIndex(t => t.id === draggedId);
    const tIdx = STATE.tasks.findIndex(t => t.id === targetId);
    if (dIdx < 0 || tIdx < 0 || dIdx === tIdx) return;
    const [dragged] = STATE.tasks.splice(dIdx, 1);
    STATE.tasks.splice(tIdx, 0, dragged);
    saveData();
    renderTasks();
}

function setFilter(filter) {
    STATE.filter = filter;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    const btn = document.querySelector(`.filter-btn[data-filter="${filter}"]`);
    if (btn) btn.classList.add('active');
    renderTasks();
}

function openEditTask(id) {
    const task = STATE.tasks.find(t => t.id === id);
    if (!task) return;
    UI.editingTask = id;
    document.getElementById('editTaskTitle').value = task.title;
    document.getElementById('editTaskDesc').value = task.description || '';
    document.getElementById('editTaskDate').value = task.date || getTodayStr();
    document.getElementById('editTaskTime').value = task.time || '';
    document.getElementById('editTaskPrio').value = task.priority || 'med';
    document.getElementById('editTaskTags').value = (task.tags || []).join(', ');
    document.getElementById('editTaskReminder').checked = !!task.reminder;
    openSheet('taskEditSheet');
}

function saveTaskEdit() {
    const id = UI.editingTask;
    const task = STATE.tasks.find(t => t.id === id);
    if (!task) return;
    task.title = document.getElementById('editTaskTitle').value.trim();
    task.description = document.getElementById('editTaskDesc').value.trim();
    task.date = document.getElementById('editTaskDate').value;
    task.time = document.getElementById('editTaskTime').value;
    task.priority = document.getElementById('editTaskPrio').value;
    task.tags = document.getElementById('editTaskTags').value.split(',').map(s => s.trim()).filter(Boolean);
    task.reminder = !!document.getElementById('editTaskReminder').checked;
    saveData();
    renderTasks();
    renderCalendar(UI.calendarYear);
    closeSheet('taskEditSheet');
    showToast(t('taskScheduled'));
}

function openProfile() {
    navigateTo('settings');
    const nameEl = document.getElementById('profileName');
    if (nameEl) nameEl.value = STATE.user.name || '';
}

function saveProfile() {
    const name = document.getElementById('profileName').value.trim();
    const greeting = (document.getElementById('profileGreeting') || {}).value || '';
    STATE.user.name = name;
    STATE.user.customGreeting = greeting;
    STATE.user.firstLaunch = false;
    saveData();
    renderAIHeader();
    updateAuthUI();
    showToast(t('profileSaved'));
}

function clearProfile() {
    STATE.user = { name: '', customGreeting: '', firstLaunch: false };
    saveData();
    renderAIHeader();
    updateAuthUI();
    showToast(t('profileCleared'));
}

// --- CALENDAR ---
function renderCalendar(year) {
    const grid = document.getElementById('calendarGrid');
    const yearLabel = document.getElementById('calendarYearLabel');
    if (!grid || !yearLabel) return;

    yearLabel.textContent = year;
    grid.innerHTML = '';

    const taskMap = buildTaskMap();
    const today = getTodayStr();
    const weekStart = 1;

    for (let month = 0; month < 12; month += 1) {
        const monthCard = document.createElement('div');
        monthCard.className = 'calendar-month';

        const monthName = document.createElement('div');
        monthName.className = 'calendar-month-name';
        monthName.textContent = MONTHS[STATE.lang][month];

        const weekRow = document.createElement('div');
        weekRow.className = 'calendar-weekdays';
        WEEKDAYS[STATE.lang].forEach(day => {
            const span = document.createElement('span');
            span.textContent = day;
            weekRow.appendChild(span);
        });

        const daysGrid = document.createElement('div');
        daysGrid.className = 'calendar-days';

        const firstDay = new Date(year, month, 1).getDay();
        const offset = (firstDay - weekStart + 7) % 7;
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        for (let i = 0; i < offset; i += 1) {
            const empty = document.createElement('div');
            empty.className = 'calendar-day disabled';
            daysGrid.appendChild(empty);
        }

        for (let day = 1; day <= daysInMonth; day += 1) {
            const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const dayEl = document.createElement('div');
            dayEl.className = 'calendar-day';
            dayEl.dataset.date = dateKey;
            dayEl.textContent = day.toString();

            if (dateKey === today) {
                dayEl.classList.add('today');
            }

            if (taskMap[dateKey]) {
                dayEl.classList.add('has-task');
            }

            daysGrid.appendChild(dayEl);
        }

        monthCard.appendChild(monthName);
        monthCard.appendChild(weekRow);
        monthCard.appendChild(daysGrid);
        grid.appendChild(monthCard);
    }
}

function changeCalendarYear(delta) {
    UI.calendarYear += delta;
    renderCalendar(UI.calendarYear);
}

function bindCalendarClick() {
    const grid = document.getElementById('calendarGrid');
    if (!grid) return;

    grid.addEventListener('click', (event) => {
        const dayEl = event.target.closest('.calendar-day');
        if (!dayEl || dayEl.classList.contains('disabled')) return;
        const date = dayEl.dataset.date;
        if (!date) return;
        openDaySheet(date);
    });
}

function openDaySheet(date) {
    UI.selectedDate = date;
    renderTasks();
    renderDaySheet(date);
    openSheet('daySheet');
}

function renderDaySheet(date) {
    const titleEl = document.getElementById('daySheetTitle');
    const list = document.getElementById('dayTaskList');
    if (!titleEl || !list) return;

    titleEl.textContent = formatDateLong(date);
    list.innerHTML = '';

    const tasksForDate = STATE.tasks
        .filter(task => (task.date || getTodayStr()) === date)
        .sort((a, b) => a.time.localeCompare(b.time));

    if (tasksForDate.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'glass-card';
        empty.textContent = t('noTasks');
        list.appendChild(empty);
        return;
    }

    tasksForDate.forEach(task => {
        const item = document.createElement('div');
        item.className = `task-item ${task.completed ? 'completed' : ''}`;
        item.onclick = () => toggleTask(task.id);

        const durationLabel = formatDuration(task.duration);
        const priorityLabel = getPriorityLabel(task.priority);

        item.innerHTML = `
            <div class="priority-tag p-${task.priority}"></div>
            <div class="check-container">
                ${task.completed ? '&#10003;' : ''}
            </div>
            <div style="flex:1">
                <div style="font-weight:700; font-size:1.05rem;">${escapeHtml(task.title)}</div>
                <div class="task-meta">
                    <span>${task.time}</span>
                    <span class="task-badge">${durationLabel}</span>
                    <span class="task-badge">${priorityLabel}</span>
                </div>
            </div>
            <div class="delete-btn" onclick="event.stopPropagation(); deleteTask(${task.id})">&times;</div>
        `;
        list.appendChild(item);
    });
}

function buildTaskMap() {
    return STATE.tasks.reduce((acc, task) => {
        const dateKey = task.date || getTodayStr();
        acc[dateKey] = (acc[dateKey] || 0) + 1;
        return acc;
    }, {});
}

// --- FOCUS / POMODORO ---
function updatePomodoroUI() {
    const timerEl = document.getElementById('focusTimer');
    const phaseEl = document.getElementById('focusPhase');
    const toggleBtn = document.getElementById('focusToggle');

    if (timerEl) timerEl.textContent = formatTimer(POMODORO.remainingSec);
    if (phaseEl) phaseEl.textContent = POMODORO.phase === 'work' ? t('focusPhaseWork') : t('focusPhaseBreak');
    if (toggleBtn) toggleBtn.textContent = POMODORO.running ? t('focusPause') : t('focusStart');
}

function togglePomodoro() {
    if (POMODORO.running) {
        pausePomodoro();
        return;
    }
    startPomodoro();
}

function startPomodoro() {
    if (POMODORO.intervalId) clearInterval(POMODORO.intervalId);
    POMODORO.running = true;
    POMODORO.intervalId = setInterval(tickPomodoro, 1000);
    updatePomodoroUI();
}

function pausePomodoro() {
    POMODORO.running = false;
    if (POMODORO.intervalId) clearInterval(POMODORO.intervalId);
    POMODORO.intervalId = null;
    updatePomodoroUI();
}

function resetPomodoro() {
    pausePomodoro();
    POMODORO.phase = 'work';
    POMODORO.remainingSec = POMODORO.workMinutes * 60;
    updatePomodoroUI();
}

function setPomodoroPreset(workMinutes, breakMinutes) {
    POMODORO.workMinutes = workMinutes;
    POMODORO.breakMinutes = breakMinutes;
    POMODORO.phase = 'work';
    POMODORO.remainingSec = workMinutes * 60;
    updatePomodoroUI();
    showToast(STATE.lang === 'ar' ? 'تم ضبط المؤقت.' : 'Timer preset updated.');
}

function tickPomodoro() {
    if (POMODORO.remainingSec > 0) {
        POMODORO.remainingSec -= 1;
        updatePomodoroUI();
        return;
    }

    playFeedbackSound('alarm');

    if (POMODORO.phase === 'work') {
        POMODORO.phase = 'break';
        POMODORO.remainingSec = POMODORO.breakMinutes * 60;
        showToast(STATE.lang === 'ar' ? 'وقت الاستراحة!' : 'Break time!');
    } else {
        POMODORO.phase = 'work';
        POMODORO.remainingSec = POMODORO.workMinutes * 60;
        showToast(STATE.lang === 'ar' ? 'لنعد للتركيز.' : 'Back to focus.');
    }

    updatePomodoroUI();
}

// --- NOTIFICATIONS (BACKGROUND READY) ---
function startAlarmObserver() {
    if (alarmIntervalId) clearInterval(alarmIntervalId);

    alarmIntervalId = setInterval(() => {
        const now = new Date();
        const today = getTodayStr();

        STATE.tasks.forEach(task => {
            const taskDate = task.date || today;
            if (taskDate !== today) return;
            if (!task.time) return;

            const [h, m] = task.time.split(':').map(Number);
            const taskDt = new Date();
            taskDt.setHours(h, m, 0, 0);

            const diffMs = taskDt - now;
            const diffMin = Math.round(diffMs / 60000);

            // 2-minute pre-alert
            if (task.reminder && diffMin === 2 && !task.preNotified) {
                fireLocalNotification(Object.assign({}, task, { pre: true }));
                task.preNotified = true;
                saveData();
            }

            // main alert
            if (task.reminder && diffMin === 0 && !task.notified && !task.completed) {
                fireLocalNotification(task);
                task.notified = true;
                saveData();
            }
        });
    }, 15000);
}

async function fireLocalNotification(task) {
    if (!('Notification' in window)) return;
    const pre = !!task.pre;
    const title = pre ? (STATE.lang === 'ar' ? 'قريبًا' : 'Upcoming') + ' — ' + t('taskReminderTitle') : t('taskReminderTitle');
    const priorityLabel = getPriorityLabel(task.priority);
    const body = pre ? `${t('taskReminderBody')} ${task.title} · ${priorityLabel} (${STATE.lang === 'ar' ? 'بعد دقيقتين' : 'in 2 minutes'})` : `${t('taskReminderBody')} ${task.title} · ${priorityLabel}`;

    if (Notification.permission === 'granted') {
        const registration = await navigator.serviceWorker.getRegistration();
        const options = {
            body,
            icon: 'https://cdn-icons-png.flaticon.com/512/2693/2693507.png',
            vibrate: [200, 100, 200],
            badge: 'https://cdn-icons-png.flaticon.com/512/2693/2693507.png',
            tag: `task-alert-${task.id}-${pre ? 'pre' : 'main'}`
        };

        if (registration) {
            registration.showNotification(title, options);
        } else {
            new Notification(title, options);
        }
    }

    if (STATE.settings.soundEnabled) {
        playFeedbackSound(pre ? 'complete' : 'alarm');
    }
    vibrate(pre ? 100 : [200, 100, 200]);
}

// --- FEEDBACK & SOUNDS ---
function getAudioContext() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    return audioCtx;
}

function playFeedbackSound(type) {
    if (!STATE.settings.soundEnabled) return;

    const ctx = getAudioContext();
    const now = ctx.currentTime;

    const playTone = (freq, start, duration, gainValue, wave = 'sine') => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(gainValue, start + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + duration);
    };

    if (type === 'add') {
        playTone(523.25, now, 0.12, 0.08);
        playTone(659.25, now + 0.08, 0.15, 0.06);
    } else if (type === 'complete') {
        playTone(440, now, 0.12, 0.08);
        playTone(554.37, now + 0.05, 0.18, 0.06);
        playTone(659.25, now + 0.12, 0.2, 0.05);
    } else if (type === 'alarm') {
        playTone(440, now, 0.25, 0.12, 'square');
        playTone(440, now + 0.35, 0.25, 0.12, 'square');
        playTone(660, now + 0.7, 0.3, 0.1, 'square');
    }
}

// --- SYSTEM UTILS ---
function saveData() {
    localStorage.setItem(DB_KEY, JSON.stringify(STATE));
}

function loadData() {
    const data = localStorage.getItem(DB_KEY);
    if (!data) return;

    const parsed = JSON.parse(data);
    Object.assign(STATE, parsed);

    STATE.settings = {
        soundEnabled: true,
        aiGreeting: true,
        themeColor: '#4CBCC2',
        cardStyle: 'glass',
        themeMode: 'light',
        installPromptDismissed: false,
        ...STATE.settings
    };

    const browserLang = (navigator.language || '').toLowerCase();
    STATE.lang = STATE.lang || (browserLang.startsWith('ar') ? 'ar' : 'en');
    STATE.user = STATE.user || { name: '', firstLaunch: true };
    STATE.tasks = (STATE.tasks || []).map(task => ({
        ...task,
        date: task.date || getTodayStr(),
        duration: Number.isFinite(task.duration) ? task.duration : 30,
        priority: task.priority || 'med',
        completed: !!task.completed,
        notified: !!task.notified
    }));
}

function vibrate(ms) {
    if (navigator.vibrate) navigator.vibrate(ms);
}

function showOnboarding() {
    document.getElementById('onboarding').style.display = 'flex';
}

function completeOnboarding() {
    const name = document.getElementById('userNameInput').value.trim();
    if (!name) return;
    STATE.user.name = name;
    STATE.user.firstLaunch = false;
    saveData();
    document.getElementById('onboarding').style.display = 'none';
    if ('Notification' in window) {
        Notification.requestPermission();
    }
    setupCore();
}

// --- SPLASH ---
function showSplashIfNeeded() {
    // show once per install/session if user hasn't seen it yet
    if (STATE.settings && STATE.settings.splashShown) return;
    const splash = document.getElementById('splash');
    if (!splash) return;
    showSplash();
    STATE.settings.splashShown = true;
    saveData();
}

function showSplash() {
    const splash = document.getElementById('splash');
    if (!splash) return;
    // show for a short moment then hide
    setTimeout(() => {
        splash.classList.add('hidden');
        setTimeout(() => splash.remove(), 600);
    }, 900);
}

// --- AUTH UI ---
function updateAuthUI() {
    const nameEl = document.getElementById('profileName');
    const avatarEl = document.getElementById('profileAvatar');
    const signedLabel = document.getElementById('signedInLabel');
    const greetingEl = document.getElementById('profileGreeting');

    if (nameEl) nameEl.value = STATE.user.name || '';
    if (avatarEl) avatarEl.src = STATE.user.photoURL || 'assets/avatar-placeholder.svg';

    if (signedLabel) {
        signedLabel.textContent = STATE.user.name ? `${t('homeWelcome')}, ${STATE.user.name}` : '';
    }

    if (greetingEl) greetingEl.value = STATE.user.customGreeting || '';
}


function navigateTo(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(id);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const navItem = document.querySelector(`[data-screen="${id}"]`);
    if (navItem) navItem.classList.add('active');

    if (id === 'calendar') {
        renderCalendar(UI.calendarYear);
    }

    if (id === 'focus') {
        updatePomodoroUI();
    }
}

function openSheet(id) {
    const sheet = document.getElementById(id);
    if (!sheet) return;
    if (id === 'taskSheet') {
        closeSheet('daySheet');
    }
    sheet.classList.add('active');

    if (id === 'taskSheet') {
        prefillTaskSheet();
    }
}

function closeSheet(id) {
    const sheet = document.getElementById(id);
    if (!sheet) return;
    sheet.classList.remove('active');
}

function prefillTaskSheet() {
    const dateInput = document.getElementById('taskDate');
    const durationInput = document.getElementById('taskDuration');
    if (dateInput) {
        dateInput.value = UI.selectedDate || getTodayStr();
    }
    if (durationInput && !durationInput.value) {
        durationInput.value = '30';
    }
}

function registerSW() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').then(() => {
            console.log('App ready for offline mode.');
        });
    }
}

function bindInstallPrompt() {
    window.addEventListener('beforeinstallprompt', (event) => {
        event.preventDefault();
        deferredInstallPrompt = event;
        if (!STATE.settings.installPromptDismissed) {
            showInstallPrompt();
        }
        // notify user and reveal badge
        showToast(t('installAvailable'));
        const badge = document.getElementById('installBadge');
        if (badge) badge.classList.add('visible');

        // request notification permission if undecided and attempt a system notification with actions if granted
        if ('Notification' in window) {
            if (Notification.permission === 'default') {
                // non-blocking request
                try { Notification.requestPermission(); } catch (e) { /* ignore */ }
            }
            if (Notification.permission === 'granted') {
                // prefer service worker notification (supports actions)
                if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) {
                    navigator.serviceWorker.getRegistration().then(reg => {
                        if (reg && reg.showNotification) {
                            reg.showNotification(t('installTitle'), {
                                body: t('installDesc'),
                                tag: 'install-available',
                                renotify: false,
                                actions: [
                                    { action: 'install', title: t('installNow') },
                                    { action: 'dismiss', title: t('installLater') }
                                ],
                                data: { source: 'installPrompt' }
                            }).catch(() => {
                                // fallback to simple Notification
                                try {
                                    const n = new Notification(t('installTitle'), { body: t('installDesc'), tag: 'install-available', renotify: false });
                                    n.onclick = function () { window.focus(); showInstallPrompt(); };
                                } catch (e) { /* ignore */ }
                            });
                        } else {
                            try {
                                const n = new Notification(t('installTitle'), { body: t('installDesc'), tag: 'install-available', renotify: false });
                                n.onclick = function () { window.focus(); showInstallPrompt(); };
                            } catch (e) { /* ignore */ }
                        }
                    }).catch(() => { /* ignore */ });
                } else {
                    try {
                        const n = new Notification(t('installTitle'), { body: t('installDesc'), tag: 'install-available', renotify: false });
                        n.onclick = function () { window.focus(); showInstallPrompt(); };
                    } catch (e) { /* ignore */ }
                }
            }
        }

        // listen for messages from the service worker (e.g., notification action clicks)
        if (navigator.serviceWorker && navigator.serviceWorker.addEventListener) {
            try {
                navigator.serviceWorker.addEventListener('message', (e) => {
                    if (e.data && e.data.type === 'trigger-install') {
                        // attempt to prompt if we have a deferred prompt; otherwise show the in-app prompt
                        if (deferredInstallPrompt) {
                            triggerInstall();
                        } else {
                            showInstallPrompt();
                        }
                    }
                });
            } catch (err) {
                // ignore
            }
        }
    });

    // Safari/iOS doesn't fire beforeinstallprompt; show small hint when appropriate
    const isIosSafari = /iphone|ipad|ipod/i.test(navigator.userAgent) && /safari/i.test(navigator.userAgent) && !/crios|fxios/i.test(navigator.userAgent);
    if (isIosSafari) {
        const iosHint = document.getElementById('iosInstallHint');
        if (iosHint) iosHint.style.display = 'block';
    }

    window.addEventListener('appinstalled', () => {
        hideInstallPrompt();
        deferredInstallPrompt = null;
        showToast(t('installed'));
        const badge = document.getElementById('installBadge');
        if (badge) badge.classList.remove('visible');
    });
}

function showInstallPrompt() {
    const prompt = document.getElementById('installPrompt');
    if (prompt) prompt.classList.add('active');
}

function hideInstallPrompt() {
    const prompt = document.getElementById('installPrompt');
    if (prompt) prompt.classList.remove('active');
}

function dismissInstallPrompt() {
    STATE.settings.installPromptDismissed = true;
    saveData();
    hideInstallPrompt();
}

async function triggerInstall() {
    if (!deferredInstallPrompt) return;
    try {
        deferredInstallPrompt.prompt();
        const result = await deferredInstallPrompt.userChoice;
        if (result && result.outcome === 'accepted') {
            showToast(STATE.lang === 'ar' ? 'تم التثبيت.' : 'Installed successfully.');
        }
    } catch (err) {
        // some browsers may reject prompting twice
        console.warn('install prompt failed', err);
    }
    deferredInstallPrompt = null;
    hideInstallPrompt();
}

// --- UI BINDINGS ---
function attachGlobalHandlers() {
    if (GLOBAL_HANDLERS_ATTACHED) return;
    GLOBAL_HANDLERS_ATTACHED = true;

    // install badge
    const badge = document.getElementById('installBadge');
    if (badge && !badge.dataset.bound) {
        badge.addEventListener('click', showInstallPrompt);
        badge.dataset.bound = '1';
    }

    // profile button (near badge)
    const profileBtn = document.getElementById('profileBtn') || document.querySelector('button[aria-label="Profile"]');
    if (profileBtn && !profileBtn.dataset.bound) {
        profileBtn.addEventListener('click', openProfile);
        profileBtn.dataset.bound = '1';
    }

    // filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.dataset.bound) return;
        btn.addEventListener('click', (e) => {
            const f = btn.dataset.filter;
            setFilter(f);
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
        btn.dataset.bound = '1';
    });

    // fab / add task
    document.querySelectorAll('.fab-plus').forEach(btn => {
        if (btn.dataset.bound) return;
        btn.addEventListener('click', () => openSheet('taskSheet'));
        btn.dataset.bound = '1';
    });

    // focus controls
    const focusToggle = document.getElementById('focusToggle');
    if (focusToggle && !focusToggle.dataset.bound) {
        focusToggle.addEventListener('click', togglePomodoro);
        focusToggle.dataset.bound = '1';
    }
    document.querySelectorAll('.preset-btn').forEach(btn => {
        if (btn.dataset.bound) return;
        btn.addEventListener('click', () => {
            const text = btn.textContent.trim();
            const parts = text.split('/').map(s => parseInt(s, 10));
            if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
                setPomodoroPreset(parts[0], parts[1]);
            }
        });
        btn.dataset.bound = '1';
    });

    document.querySelectorAll('.nav-item').forEach(item => {
        if (item.dataset.bound) return;
        item.addEventListener('click', () => {
            const id = item.dataset.screen;
            if (id) navigateTo(id);
            document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
            item.classList.add('active');
        });
        item.dataset.bound = '1';
    });

    // sheet close buttons
    document.querySelectorAll('[onclick]').forEach(el => {
        const attr = el.getAttribute('onclick') || '';
        try {
            if (attr.includes("closeSheet('taskEditSheet')") && !el.dataset.boundCloseEdit) {
                el.addEventListener('click', () => closeSheet('taskEditSheet'));
                el.dataset.boundCloseEdit = '1';
            }
            if (attr.includes("openSheet('taskSheet')") && !el.dataset.boundOpenSheet) {
                el.addEventListener('click', () => openSheet('taskSheet'));
                el.dataset.boundOpenSheet = '1';
            }
            if (attr.includes("dismissInstallPrompt") && !el.dataset.boundDismiss) {
                el.addEventListener('click', dismissInstallPrompt);
                el.dataset.boundDismiss = '1';
            }
            if (attr.includes("triggerInstall") && !el.dataset.boundTrigger) {
                el.addEventListener('click', triggerInstall);
                el.dataset.boundTrigger = '1';
            }
        } catch (err) {
            // ignore, element may be dynamic
        }
    });

    // profile save/clear buttons
    document.querySelectorAll('button').forEach(btn => {
        const onclick = btn.getAttribute('onclick') || '';
        if (onclick.includes('saveProfile') && !btn.dataset.boundSave) { btn.addEventListener('click', saveProfile); btn.dataset.boundSave = '1'; }
        if (onclick.includes('clearProfile') && !btn.dataset.boundClear) { btn.addEventListener('click', clearProfile); btn.dataset.boundClear = '1'; }
    });

    // make sure nav and other elements are tappable (fix pointer issues)
    document.querySelectorAll('.glass-card, .toolbar, .nav-item, .ghost-btn, .primary-btn, .preset-btn, .filter-btn, .fab-plus').forEach(el => {
        el.style.cursor = 'pointer';
        el.style.userSelect = 'none';
    });

    // expose critical functions to global window (safety for inline handlers)
    const expose = ['openProfile','showInstallPrompt','dismissInstallPrompt','triggerInstall','setFilter','openSheet','closeSheet','navigateTo','saveProfile','clearProfile','togglePomodoro','resetPomodoro','setPomodoroPreset','addTask','saveTaskEdit','completeOnboarding','renderTasks','setLanguage'];
    expose.forEach(name => {
        try {
            if (typeof window[name] !== 'function') {
                const fn = eval(name);
                if (typeof fn === 'function') {
                    window[name] = fn;
                }
            }
        } catch (e) {
            // ignore evaluation errors for non-existent symbols
        }
    });

    // run a quick check of bindings
    setTimeout(() => checkBindings(), 250);
}

// --- FIREBASE (optional) ---









function signOut() {
    if (window.FB_AUTH) FB_AUTH.signOut();

    // handle demo user separately
    if (STATE.user && STATE.user.uid === 'demo') {
        STATE.user = { name: '', firstLaunch: false };
        saveData();
        updateAuthUI();
        renderAIHeader();
        showToast(t('demoSignedOut'));
        return;
    }

    STATE.user = { name: '', firstLaunch: false };
    saveData();
    renderAIHeader();
}



// --- PUSH SUBSCRIPTION (VAPID) ---
async function subscribeToPush(vapidPublicKey) {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
        showToast('Push not supported in this browser');
        return null;
    }
    const reg = await navigator.serviceWorker.ready;
    try {
        const sub = await reg.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlBase64ToUint8Array(vapidPublicKey)
        });
        // send subscription to your server to save it
        showToast('Subscribed to push');
        return sub;
    } catch (err) {
        console.warn('Push subscribe failed', err);
        showToast('Push subscription failed');
        return null;
    }
}

// --- FIREBASE CONFIG UI ---




function urlBase64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
        outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
}

function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

function initHaptics() {
    // Reserved for future haptic patterns.
}

function escapeHtml(str) {
    return str.replace(/[&<>'"]/g, (char) => {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return map[char] || char;
    });
}

function getPriorityLabel(priority) {
    if (priority === 'high') return t('priorityHigh');
    if (priority === 'low') return t('priorityLow');
    return t('priorityMed');
}

function formatDuration(minutes) {
    return `${minutes} ${t('durationUnit')}`;
}

function formatTimer(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatDateLabel(dateStr) {
    const today = getTodayStr();
    if (dateStr === today) return t('todayLabel');
    return new Intl.DateTimeFormat(STATE.lang, { month: 'short', day: 'numeric' }).format(parseLocalDate(dateStr));
}

function formatDateLong(dateStr) {
    return new Intl.DateTimeFormat(STATE.lang, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
        .format(parseLocalDate(dateStr));
}

function parseLocalDate(dateStr) {
    const [year, month, day] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day);
}

function getTodayStr() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Global UI Binders
window.completeOnboarding = completeOnboarding;
window.addTask = addTask;
window.openSheet = openSheet;
window.closeSheet = closeSheet;
window.navigateTo = navigateTo;
window.deleteTask = deleteTask;
window.changeCalendarYear = changeCalendarYear;
window.togglePomodoro = togglePomodoro;
window.resetPomodoro = resetPomodoro;
window.setPomodoroPreset = setPomodoroPreset;
window.setLanguage = setLanguage;
window.setThemeMode = setThemeMode;
window.dismissInstallPrompt = dismissInstallPrompt;
window.triggerInstall = triggerInstall;
window.renderAIHeader = renderAIHeader;
window.setFilter = setFilter;
window.openEditTask = openEditTask;
window.saveTaskEdit = saveTaskEdit;
window.saveProfile = saveProfile;
window.clearProfile = clearProfile;
window.openProfile = openProfile;
window.signInWithGoogle = signInWithGoogle;
window.signInWithApple = signInWithApple;
window.signOut = signOut;
