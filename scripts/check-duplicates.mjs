
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDirectory = fileURLToPath(
    new URL('../', import.meta.url)
);

const languagesDirectory = path.join(
    rootDirectory,
    'src/components/Data/languages'
);

const normalizeText = (text, locale) => {
    return text
        .normalize('NFC')
        .toLocaleLowerCase(locale)
        .replace(/\p{P}/gu, ' ')
        .replace(/\s+/g, ' ')
        .trim();
};

let totalItems = 0;
let totalGroups = 0;
let totalRepeatedItems = 0;

const languages = fs.readdirSync(
    languagesDirectory,
    { withFileTypes: true }
).filter(entry => entry.isDirectory());

for (const language of languages) {

    const directory = path.join(
        languagesDirectory,
        language.name
    );

    const configPath = path.join(
        directory,
        'language.json'
    );

    if (!fs.existsSync(configPath)) continue;

    const config = JSON.parse(
        fs.readFileSync(configPath, 'utf8')
            .replace(/^\uFEFF/, '')
    );

    const entries = new Map();

    let languageItems = 0;
    let duplicateGroups = 0;
    let repeatedItems = 0;

    const files = fs.readdirSync(directory)
        .filter(file =>
            file.endsWith('.json') &&
            file !== 'language.json'
        )
        .sort();

    for (const file of files) {

        const category = path.basename(file, '.json');

        const items = JSON.parse(
            fs.readFileSync(
                path.join(directory, file),
                'utf8'
            ).replace(/^\uFEFF/, '')
        );

        if (!Array.isArray(items)) continue;

        for (const item of items) {

            languageItems++;

            const text =
                item.word ??
                item.phrase ??
                item.letter;

            if (typeof text !== 'string') continue;

            const normalized = normalizeText(
                text,
                config.locale
            );

            if (!normalized) continue;

            if (!entries.has(normalized)) {
                entries.set(normalized, []);
            }

            entries.get(normalized).push({
                text,
                category,
                id: item.id,
                level: item.level ?? 1
            });
        }
    }

    console.log('\n' + '='.repeat(60));
    console.log(
        `${config.language} (${language.name})`
    );
    console.log('='.repeat(60));

    for (const occurrences of entries.values()) {

        if (occurrences.length < 2) continue;

        duplicateGroups++;
        repeatedItems += occurrences.length - 1;

        console.log(
            `\nDUPLICATE: "${occurrences[0].text}"`
        );

        for (const entry of occurrences) {

            console.log(
                `  - ${entry.category}.json` +
                ` | ID: ${entry.id}` +
                ` | Level: ${entry.level}` +
                ` | Text: ${entry.text}`
            );
        }
    }

    console.log('\nLanguage summary:');
    console.log(`Learning items: ${languageItems}`);
    console.log(`Duplicate groups: ${duplicateGroups}`);
    console.log(`Repeated items: ${repeatedItems}`);

    totalItems += languageItems;
    totalGroups += duplicateGroups;
    totalRepeatedItems += repeatedItems;
}

console.log('\n' + '='.repeat(60));
console.log('GLOBAL CURRICULUM SUMMARY');
console.log('='.repeat(60));
console.log(`Learning items: ${totalItems}`);
console.log(`Duplicate groups: ${totalGroups}`);
console.log(`Repeated items: ${totalRepeatedItems}`);
