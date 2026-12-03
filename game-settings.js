(() => {
    if (document.getElementById('buuro-game-settings')) return;

    const enabledKey = 'buuro-menu-music-enabled-v1';
    const volumeKey = 'buuro-menu-music-volume-v1';
    const script = document.currentScript;
    const menuUrl = script.dataset.menuUrl || 'index.html?menu=1#menu-container';
    let enabled = false;
    let volume = 40;
    let storageError = false;

    try {
        const savedEnabled = localStorage.getItem(enabledKey);
        const savedVolume = localStorage.getItem(volumeKey);
        enabled = savedEnabled === 'true';
        if (savedVolume !== null) {
            const parsedVolume = Number(savedVolume);
            if (Number.isFinite(parsedVolume) && parsedVolume >= 0 && parsedVolume <= 100) {
                volume = parsedVolume;
            }
        }
    } catch (error) {
        storageError = true;
        console.error('Não foi possível carregar as configurações de áudio.', error);
    }

    const style = document.createElement('style');
    style.textContent = `
        .buuro-settings-button,
        .buuro-settings-panel,
        .buuro-settings-panel * {
            box-sizing: border-box;
        }

        .buuro-settings-button {
            position: fixed;
            top: 16px;
            right: 16px;
            z-index: 10000;
            display: grid;
            width: 46px;
            height: 46px;
            place-items: center;
            border: 1px solid rgba(255,255,255,0.28);
            border-radius: 50%;
            background: #18212b;
            color: #fff;
            box-shadow: 0 8px 24px rgba(0,0,0,0.28);
            cursor: pointer;
            font: 24px/1 sans-serif;
        }

        .buuro-settings-button:hover,
        .buuro-settings-button:focus-visible {
            background: #2b3a49;
        }

        .buuro-settings-panel {
            position: fixed;
            top: 72px;
            right: 16px;
            z-index: 10001;
            width: min(320px, calc(100vw - 32px));
            padding: 18px;
            border: 1px solid rgba(255,255,255,0.18);
            border-radius: 16px;
            background: #151c26;
            color: #fff;
            box-shadow: 0 18px 50px rgba(0,0,0,0.42);
            font: 15px/1.45 system-ui, sans-serif;
        }

        .buuro-settings-panel[hidden] { display: none; }
        .buuro-settings-panel h2 { margin: 0 0 16px; font-size: 1.15rem; }

        .buuro-settings-toggle {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 16px;
            cursor: pointer;
        }

        .buuro-settings-toggle input {
            width: 18px;
            height: 18px;
            accent-color: #f5c542;
        }

        .buuro-settings-volume {
            display: grid;
            gap: 8px;
            margin-bottom: 18px;
        }

        .buuro-settings-volume input { width: 100%; accent-color: #f5c542; }
        .buuro-settings-volume output { color: #f5c542; text-align: right; }

        .buuro-settings-menu {
            display: inline-flex;
            min-height: 40px;
            align-items: center;
            padding: 0 12px;
            border: 1px solid rgba(255,255,255,0.2);
            border-radius: 9px;
            color: #fff;
            text-decoration: none;
        }

        .buuro-settings-menu:hover,
        .buuro-settings-menu:focus-visible { background: rgba(255,255,255,0.1); }

        .buuro-settings-status {
            min-height: 1em;
            margin: 10px 0 0;
            color: #ffb4a9;
            font-size: 0.8rem;
        }

        a[href*="menu=1"]:not(.buuro-settings-menu),
        #menu-btn,
        #music-toggle,
        #music-button,
        #musicBtn,
        #btnMusica,
        #soundToggleBtn {
            display: none !important;
        }
    `;
    document.head.append(style);

    const button = document.createElement('button');
    button.className = 'buuro-settings-button';
    button.type = 'button';
    button.textContent = '⚙';
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', 'buuro-game-settings');
    button.title = 'Configurações';

    const panel = document.createElement('section');
    panel.className = 'buuro-settings-panel';
    panel.id = 'buuro-game-settings';
    panel.hidden = true;
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-labelledby', 'buuro-settings-title');

    const heading = document.createElement('h2');
    heading.id = 'buuro-settings-title';
    const toggleLabel = document.createElement('label');
    toggleLabel.className = 'buuro-settings-toggle';
    const toggle = document.createElement('input');
    toggle.type = 'checkbox';
    const toggleText = document.createElement('span');
    toggleLabel.append(toggle, toggleText);

    const volumeLabel = document.createElement('label');
    volumeLabel.className = 'buuro-settings-volume';
    const volumeText = document.createElement('span');
    const volumeControl = document.createElement('input');
    volumeControl.type = 'range';
    volumeControl.min = '0';
    volumeControl.max = '100';
    volumeControl.step = '5';
    const volumeOutput = document.createElement('output');
    volumeLabel.append(volumeText, volumeControl, volumeOutput);

    const menuLink = document.createElement('a');
    menuLink.className = 'buuro-settings-menu';
    menuLink.href = menuUrl;
    const status = document.createElement('p');
    status.className = 'buuro-settings-status';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    panel.append(heading, toggleLabel, volumeLabel, menuLink, status);
    document.body.append(button, panel);

    const managedMedia = new WeakSet();
    const nativeMusicToggle = document.querySelector(
        '#music-toggle, #music-button, #musicBtn, #btnMusica, #soundToggleBtn'
    );
    if (nativeMusicToggle) {
        nativeMusicToggle.addEventListener('click', event => event.stopPropagation());
    }

    function translate(key, fallback) {
        return window.BuuroLanguage
            ? window.BuuroLanguage.translate(key)
            : fallback;
    }

    function updateLabels() {
        heading.textContent = translate('settings', 'Configurações');
        button.setAttribute('aria-label', translate('settings', 'Configurações'));
        button.title = translate('settings', 'Configurações');
        toggleText.textContent = translate('musicEnabledLabel', 'Ativar música');
        volumeText.textContent = translate('musicVolumeLabel', 'Volume da música');
        menuLink.textContent = translate('runnerBackMenu', '← Voltar ao menu');
        if (storageError) status.textContent = translate('preferenceSaveError', 'Não foi possível salvar essa preferência.');
    }

    function applyAudioSettings() {
        document.querySelectorAll('audio, video').forEach(media => {
            if (!managedMedia.has(media)) {
                managedMedia.add(media);
                media.addEventListener('volumechange', () => enforceMediaSettings(media));
            }
            media.muted = !enabled;
            media.volume = volume / 100;
        });
        toggle.checked = enabled;
        volumeControl.value = String(volume);
        volumeOutput.value = `${volume}%`;
        volumeOutput.textContent = `${volume}%`;
        window.BuuroGameSettings = { enabled, volume: volume / 100 };
        window.dispatchEvent(new CustomEvent('buuro-audio-settings-changed', {
            detail: window.BuuroGameSettings
        }));
    }

    function enforceMediaSettings(media) {
        const targetVolume = volume / 100;
        if (media.muted !== !enabled) media.muted = !enabled;
        if (Math.abs(media.volume - targetVolume) > 0.001) media.volume = targetVolume;
    }

    function syncNativeMusic() {
        if (!nativeMusicToggle || nativeMusicToggle.disabled) return;
        const pressed = nativeMusicToggle.getAttribute('aria-pressed');
        const text = `${nativeMusicToggle.textContent} ${nativeMusicToggle.title}`.toLowerCase();
        const isPlaying = pressed !== null
            ? pressed === 'true'
            : /desligar|pausar|pause|stop/.test(text) ||
                Array.from(document.querySelectorAll('audio, video')).some(media => !media.paused);
        if (isPlaying !== enabled) nativeMusicToggle.click();
    }

    function savePreference(key, value) {
        try {
            localStorage.setItem(key, value);
            storageError = false;
            status.textContent = '';
        } catch (error) {
            storageError = true;
            console.error('Não foi possível salvar as configurações de áudio.', error);
            status.textContent = translate('preferenceSaveError', 'Não foi possível salvar essa preferência.');
        }
    }

    function closePanel() {
        panel.hidden = true;
        button.setAttribute('aria-expanded', 'false');
    }

    updateLabels();
    applyAudioSettings();
    syncNativeMusic();

    toggle.addEventListener('change', () => {
        enabled = toggle.checked;
        savePreference(enabledKey, String(enabled));
        applyAudioSettings();
        syncNativeMusic();
    });

    volumeControl.addEventListener('input', () => {
        volume = Number(volumeControl.value);
        savePreference(volumeKey, String(volume));
        applyAudioSettings();
    });

    menuLink.addEventListener('click', event => {
        const earlyExitLink = document.getElementById('early-exit-link');
        const menuButton = document.getElementById('menu-btn');
        const endScreen = document.getElementById('end-screen');
        const confirmExit = earlyExitLink &&
            (!endScreen || window.getComputedStyle(endScreen).display === 'none');
        if (confirmExit) {
            event.preventDefault();
            const click = new MouseEvent('click', { bubbles: true, cancelable: true });
            if (earlyExitLink.dispatchEvent(click)) window.location.assign(menuUrl);
        } else if (menuButton) {
            event.preventDefault();
            menuButton.click();
        }
    });

    button.addEventListener('click', () => {
        panel.hidden = !panel.hidden;
        button.setAttribute('aria-expanded', String(!panel.hidden));
        if (!panel.hidden) toggle.focus();
    });

    document.addEventListener('click', event => {
        if (!panel.hidden && !panel.contains(event.target) && !button.contains(event.target)) {
            closePanel();
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !panel.hidden) {
            closePanel();
            button.focus();
        }
    });

    window.addEventListener('buuro-language-changed', updateLabels);
    window.addEventListener('storage', event => {
        if (event.key === enabledKey || event.key === volumeKey || event.key === null) {
            try {
                const savedEnabled = localStorage.getItem(enabledKey);
                enabled = savedEnabled === null || savedEnabled === 'true';
                const savedVolume = localStorage.getItem(volumeKey);
                if (savedVolume !== null) {
                    const parsedVolume = Number(savedVolume);
                    if (Number.isFinite(parsedVolume) && parsedVolume >= 0 && parsedVolume <= 100) {
                        volume = parsedVolume;
                    }
                }
                applyAudioSettings();
            } catch (error) {
                storageError = true;
                console.error('Não foi possível atualizar as configurações de áudio.', error);
                updateLabels();
            }
        }
    });
})();
