
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv from 'ajv';

const rootDirectory = fileURLToPath(
    new URL('../', import.meta.url)
);

const dataDirectory = process.env.LLFK_DATA_DIRECTORY
    ? path.resolve(process.env.LLFK_DATA_DIRECTORY)
    : path.join(
        rootDirectory,
        'src',
        'components',
        'Data'
    );

const languagesDirectory = path.join(
    dataDirectory,
    'languages'
);

const schemasDirectory = path.join(
    dataDirectory,
    'schemas'
);

const ajv = new Ajv({
    allErrors: true,
    strict: true
});

let errorCount = 0;
let languageCount = 0;
let contentFileCount = 0;
let itemCount = 0;

const readJson = (filePath) => {

    const content = fs.readFileSync(
        filePath,
        'utf8'
    );

    return JSON.parse(
        content.replace(/^\uFEFF/, '')
    );
};

const reportError = (filePath, message) => {

    errorCount++;

    const relativePath = path.relative(
        rootDirectory,
        filePath
    );

    console.error(
        `ERROR: ${relativePath}`
    );

    console.error(`  ${message}`);
};

const schemas = {
    language: readJson(
        path.join(
            schemasDirectory,
            'language.schema.json'
        )
    ),
    alphabet: readJson(
        path.join(
            schemasDirectory,
            'alphabet.schema.json'
        )
    ),
    vocabulary: readJson(
        path.join(
            schemasDirectory,
            'vocabulary.schema.json'
        )
    ),
    phrase: readJson(
        path.join(
            schemasDirectory,
            'phrase.schema.json'
        )
    )
};

const validators = Object.fromEntries(
    Object.entries(schemas).map(
        ([type, schema]) => [
            type,
            ajv.compile(schema)
        ]
    )
);

const curriculum = readJson(
    path.join(
        dataDirectory,
        'curriculum',
        'categories.json'
    )
);

const categories = new Map(
    curriculum.map(category => [
        category.id,
        category
    ])
);

const validateSchema = (data, type, filePath) => {

    const validator = validators[type];

    if (!validator) {
        reportError(
            filePath,
            `Unsupported content type: ${type}`
        );

        return false;
    }

    if (validator(data)) {
        return true;
    }

    for (const error of validator.errors ?? []) {

        const location = error.instancePath || '/';

        reportError(
            filePath,
            `${location}: ${error.message}`
        );
    }

    return false;
};

const validateUniqueIds = (items, filePath) => {

    const ids = new Set();

    for (const item of items) {

        if (ids.has(item.id)) {
            reportError(
                filePath,
                `Duplicate item ID: "${item.id}"`
            );
        }

        ids.add(item.id);
    }
};

const validateLanguage = (directoryName) => {

    const languageDirectory = path.join(
        languagesDirectory,
        directoryName
    );

    const configPath = path.join(
        languageDirectory,
        'language.json'
    );

    languageCount++;

    console.log(
        `\nValidating language: ${directoryName}`
    );

    if (!fs.existsSync(configPath)) {

        reportError(
            configPath,
            'Missing language configuration.'
        );

        return;
    }

    let config;

    try {
        config = readJson(configPath);
    }
    catch (error) {
        reportError(configPath, error.message);
        return;
    }

    if (!validateSchema(
        config,
        'language',
        configPath
    )) {
        return;
    }

    if (config.code !== directoryName) {

        reportError(
            configPath,
            `Language code "${config.code}" does not match folder "${directoryName}".`
        );
    }

    try {
        Intl.getCanonicalLocales(config.locale);
    }
    catch {
        reportError(
            configPath,
            `Invalid locale: "${config.locale}"`
        );
    }

    const files = fs.readdirSync(
        languageDirectory,
        { withFileTypes: true }
    )
        .filter(entry =>
            entry.isFile() &&
            entry.name.endsWith('.json') &&
            entry.name !== 'language.json'
        )
        .map(entry => entry.name)
        .sort();

    let validCategoryCount = 0;

    for (const file of files) {

        const filePath = path.join(
            languageDirectory,
            file
        );

        const categoryId = path.basename(
            file,
            '.json'
        );

        contentFileCount++;

        const category = categories.get(categoryId);

        if (!category) {

            reportError(
                filePath,
                `Unknown curriculum category: "${categoryId}"`
            );

            continue;
        }

        let items;

        try {
            items = readJson(filePath);
        }
        catch (error) {
            reportError(filePath, error.message);
            continue;
        }

        if (!validateSchema(
            items,
            category.type,
            filePath
        )) {
            continue;
        }

        const previousErrorCount = errorCount;

        validateUniqueIds(items, filePath);

        if (errorCount !== previousErrorCount) {
            continue;
        }

        itemCount += items.length;

        if (items.length > 0) {
            validCategoryCount++;
        }

        console.log(
            `  OK: ${file} (${items.length} items)`
        );
    }

    if (
        config.enabled &&
        validCategoryCount === 0
    ) {
        reportError(
            configPath,
            'Enabled languages must contain at least one valid, non-empty category.'
        );
    }
};

console.log(
    'Learn Languages for Kids - Content Validator'
);

console.log(
    '============================================'
);

const languageDirectories = fs.readdirSync(
    languagesDirectory,
    { withFileTypes: true }
)
    .filter(entry => entry.isDirectory())
    .map(entry => entry.name)
    .sort();

for (const directory of languageDirectories) {
    validateLanguage(directory);
}

console.log('\nValidation summary');
console.log('------------------');

console.log(`Languages: ${languageCount}`);
console.log(`Content files: ${contentFileCount}`);
console.log(`Learning items: ${itemCount}`);
console.log(`Errors: ${errorCount}`);

if (errorCount > 0) {

    console.error('\nContent validation failed.');

    process.exitCode = 1;
}
else {

    console.log('\nContent validation passed.');

    process.exitCode = 0;
}
