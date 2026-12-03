
import fs from 'node:fs';
import path from 'node:path';

import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

import {
    isValidLanguageCode,
    isValidLocale,
    isValidColor,
    isValidDirection,
    isValidFlagPath,
    isNonEmptyString,
    buildLanguageConfig,
    generateLanguage
} from './language-generator.mjs';

const rootDirectory = fileURLToPath(
    new URL('../', import.meta.url)
);

const languagesDirectory = path.join(
    rootDirectory,
    'src',
    'components',
    'Data',
    'languages'
);

const readline = createInterface({
    input: stdin,
    output: stdout
});

const ask = async (label, defaultValue = '') => {

    const suffix = defaultValue
        ? ` [${defaultValue}]`
        : '';

    const answer = await readline.question(
        `${label}${suffix}: `
    );

    return answer.trim() || defaultValue;
};

const askValidated = async (
    label,
    validator,
    errorMessage,
    defaultValue = ''
) => {

    while (true) {

        const value = await ask(
            label,
            defaultValue
        );

        if (validator(value)) {
            return value;
        }

        console.error(`ERROR: ${errorMessage}`);
    }
};

const createLanguage = async () => {

    console.log('\nLearn Languages for Kids');
    console.log('New Language Generator');
    console.log('================================\n');

    const code = await askValidated(
        'Language code',
        isValidLanguageCode,
        'Use a valid lowercase language code.'
    );

    if (fs.existsSync(
        path.join(languagesDirectory, code)
    )) {
        throw new Error(
            `Language "${code}" already exists.`
        );
    }

    const language = await askValidated(
        'Language name in English',
        isNonEmptyString,
        'Language name cannot be empty.'
    );

    const nativeName = await askValidated(
        'Native language name',
        isNonEmptyString,
        'Native language name cannot be empty.',
        language
    );

    const locale = await askValidated(
        'Locale',
        isValidLocale,
        'Enter a valid locale, such as fr-FR.',
        code
    );

    const direction = await askValidated(
        'Reading direction',
        isValidDirection,
        'Reading direction must be ltr or rtl.',
        'ltr'
    );

    const color = await askValidated(
        'Card color',
        isValidColor,
        'Enter a hexadecimal color.',
        '#DFEAF6'
    );

    const flag = await askValidated(
        'Flag path',
        isValidFlagPath,
        'Use a local SVG path.',
        `/flags/${code}.svg`
    );

    const options = {
        code,
        language,
        nativeName,
        locale,
        direction,
        color,
        flag
    };

    const config = buildLanguageConfig(options);

    console.log('\nLanguage configuration:\n');
    console.log(JSON.stringify(config, null, 4));

    const confirmation = await ask(
        '\nCreate this language? (y/n)',
        'n'
    );

    if (confirmation.toLowerCase() !== 'y') {
        console.log('\nOperation cancelled.');
        return;
    }

    const result = generateLanguage(
        languagesDirectory,
        options
    );

    for (const file of result.files) {
        console.log(`OK: ${file} created.`);
    }

    console.log('\nLanguage created successfully!');
    console.log(`Directory: ${result.directory}`);
    console.log('Status: Disabled - Coming soon');

    console.log('\nNext steps:');
    console.log('1. Add the language flag.');
    console.log('2. Add learning content.');
    console.log('3. Run npm run validate:content.');
    console.log('4. Enable the language when it is ready.');
    console.log('5. Run tests and review the application.');
};

try {
    await createLanguage();
}
catch (error) {
    console.error(`\nERROR: ${error.message}`);
    process.exitCode = 1;
}
finally {
    readline.close();
}
