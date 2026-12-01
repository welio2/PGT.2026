(() => {
    const preferenceKey = 'buuro-show-explanatory-text-v1';
    const colorSchemeKey = 'buuro-color-scheme-v1';
    const activeSkinKey = 'buuro-active-skin-v1';
    const skinClasses = [
        'skin-neon',
        'skin-arcade',
        'skin-ocean',
        'skin-green',
        'skin-red',
        'skin-blue',
        'skin-purple',
        'skin-orange',
        'skin-pink',
        'skin-legendary',
        'skin-mission'
    ];
    const fallbackErrorMessage = 'Não foi possível salvar essa preferência neste navegador.';
    let storageError = null;
    let colorSchemeStorageError = null;

    function errorMessage() {
        return window.BuuroLanguage
            ? window.BuuroLanguage.translate('preferenceSaveError')
            : fallbackErrorMessage;
    }

    function reportStorageError(error) {
        storageError = error;
        console.error('Não foi possível acessar a preferência de textos explicativos.', error);
        const status = document.getElementById('explanatory-text-status');
        if (status) status.textContent = errorMessage();
    }

    function readPreference() {
        try {
            return localStorage.getItem(preferenceKey) !== 'false';
        } catch (error) {
            reportStorageError(error);
            return true;
        }
    }

    function applyPreference(showExplanatoryText) {
        document.documentElement.classList.toggle('hide-explanatory-text', !showExplanatoryText);
        const toggle = document.getElementById('show-explanatory-text');
        if (toggle) toggle.checked = showExplanatoryText;
    }

    function readColorScheme() {
        try {
            return localStorage.getItem(colorSchemeKey) === 'light' ? 'light' : 'dark';
        } catch (error) {
            colorSchemeStorageError = error;
            console.error('Não foi possível carregar o modo de cor salvo.', error);
            return 'dark';
        }
    }

    function applyColorScheme(colorScheme) {
        document.documentElement.classList.toggle('theme-light', colorScheme === 'light');
        const select = document.getElementById('color-scheme-select');
        if (select) select.value = colorScheme;
    }

    function reportColorSchemeError(error) {
        colorSchemeStorageError = error;
        console.error('Não foi possível salvar o modo de cor neste navegador.', error);
        const status = document.getElementById('color-scheme-status');
        if (status) status.textContent = errorMessage();
    }

    function applySkin() {
        skinClasses.forEach((className) => document.documentElement.classList.remove(className));
        try {
            const skin = localStorage.getItem(activeSkinKey);
            if (skin === null || skin === 'default') return;
            const className = `skin-${skin}`;
            if (!skinClasses.includes(className)) {
                console.error('A skin salva não é reconhecida.', skin);
                return;
            }
            document.documentElement.classList.add(className);
        } catch (error) {
            console.error('Não foi possível carregar a skin salva.', error);
        }
    }

    applyPreference(readPreference());
    applyColorScheme(readColorScheme());
    applySkin();

    document.addEventListener('DOMContentLoaded', () => {
        applyPreference(readPreference());
        applyColorScheme(readColorScheme());
        const toggle = document.getElementById('show-explanatory-text');
        const status = document.getElementById('explanatory-text-status');
        const colorSchemeSelect = document.getElementById('color-scheme-select');
        const colorSchemeStatus = document.getElementById('color-scheme-status');
        if (storageError && status) status.textContent = errorMessage();
        if (colorSchemeStorageError && colorSchemeStatus) colorSchemeStatus.textContent = errorMessage();

        if (toggle) {
            toggle.addEventListener('change', () => {
                const showExplanatoryText = toggle.checked;
                try {
                    localStorage.setItem(preferenceKey, String(showExplanatoryText));
                } catch (error) {
                    reportStorageError(error);
                }
                applyPreference(showExplanatoryText);
            });
        }

        if (colorSchemeSelect) {
            colorSchemeSelect.addEventListener('change', () => {
                const colorScheme = colorSchemeSelect.value === 'light' ? 'light' : 'dark';
                try {
                    localStorage.setItem(colorSchemeKey, colorScheme);
                } catch (error) {
                    reportColorSchemeError(error);
                }
                applyColorScheme(colorScheme);
            });
        }
    });

    window.addEventListener('buuro-language-changed', () => {
        if (storageError) {
            const status = document.getElementById('explanatory-text-status');
            if (status) status.textContent = errorMessage();
        }
        if (colorSchemeStorageError) {
            const status = document.getElementById('color-scheme-status');
            if (status) status.textContent = errorMessage();
        }
    });

    window.addEventListener('storage', (event) => {
        if (event.key === preferenceKey || event.key === null) {
            applyPreference(readPreference());
        }
        if (event.key === activeSkinKey || event.key === null) {
            applySkin();
        }
        if (event.key === colorSchemeKey || event.key === null) {
            applyColorScheme(readColorScheme());
        }
    });
})();
