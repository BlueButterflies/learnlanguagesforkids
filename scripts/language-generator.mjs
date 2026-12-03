
import fs from 'node:fs';
import path from 'node:path';

export const isValidLanguageCode = (code) =>
    typeof code === 'string' &&
    /^[a-z]{2,3}(-[a-z0-9]{2,8})*$/.test(code);

export const isValidColor = (color) =>
    typeof color === 'string' &&
    /^#[0-9A-Fa-f]{6}$/.test(color);

export const isValidDirection = (direction) =>
    ['ltr', 'rtl'].includes(direction);

export const isValidFlagPath = (flag) =>
    typeof flag === 'string' &&
    /^\/flags\/[a-z0-9-]+\.svg$/.test(flag);

export const isValidLocale = (locale) => {

    if (typeof locale !== 'string') {
        return false;
    }

    try {
        return Intl.getCanonicalLocales(locale).length === 1;
    }
    catch {
        return false;
    }
};

export const isNonEmptyString = (value) =>
    typeof value === 'string' &&
    value.trim().length > 0;

export const buildLanguageConfig = ({
    code,
    language,
    nativeName = language,
    locale = code,
    direction = 'ltr',
    color = '#DFEAF6',
    flag = `/flags/${code}.svg`
}) => {

    if (!isValidLanguageCode(code)) {
        throw new Error('Invalid language code.');
    }

    if (!isNonEmptyString(language)) {
        throw new Error('Invalid language name.');
    }

    if (!isNonEmptyString(nativeName)) {
        throw new Error('Invalid native language name.');
    }

    if (!isValidLocale(locale)) {
        throw new Error('Invalid locale.');
    }

    if (!isValidDirection(direction)) {
        throw new Error('Invalid reading direction.');
    }

    if (!isValidColor(color)) {
        throw new Error('Invalid card color.');
    }

    if (!isValidFlagPath(flag)) {
        throw new Error('Invalid flag path.');
    }

    return {
        code,
        locale,
        language: language.trim(),
        nativeName: nativeName.trim(),
        title: `Learn ${language.trim()}`,
        description: 'Choose your next adventure.',
        flag,
        color,
        direction,
        enabled: false,
        order: 999,
        stories: {
            title: 'Fairy Tales',
            description:
                `Listen, read and discover magical stories in ${language.trim()}.`,
            icon: '📖',
            color: '#E7E8FA',
            available: false
        }
    };
};

const writeJson = (filePath, data) => {

    fs.writeFileSync(
        filePath,
        JSON.stringify(data, null, 4) + '\n',
        {
            encoding: 'utf8',
            flag: 'wx'
        }
    );
};

export const generateLanguage = (
    languagesDirectory,
    options
) => {

    const config = buildLanguageConfig(options);

    const languageDirectory = path.join(
        languagesDirectory,
        config.code
    );

    if (fs.existsSync(languageDirectory)) {
        throw new Error(
            `Language "${config.code}" already exists.`
        );
    }

    fs.mkdirSync(languageDirectory);

    try {

        writeJson(
            path.join(languageDirectory, 'language.json'),
            config
        );

        writeJson(
            path.join(languageDirectory, 'alphabet.json'),
            []
        );

        writeJson(
            path.join(languageDirectory, 'animals.json'),
            []
        );

    }
    catch (error) {

        fs.rmSync(languageDirectory, {
            recursive: true,
            force: true
        });

        throw error;
    }

    return {
        config,
        directory: languageDirectory,
        files: [
            'language.json',
            'alphabet.json',
            'animals.json'
        ]
    };
};
