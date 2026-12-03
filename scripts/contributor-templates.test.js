
// @vitest-environment node

import {
    describe,
    test,
    expect
} from 'vitest';

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv from 'ajv';

const rootDirectory = fileURLToPath(
    new URL('../', import.meta.url)
);

const templatesDirectory = path.join(
    rootDirectory,
    'templates',
    'new-language'
);

const schemasDirectory = path.join(
    rootDirectory,
    'src',
    'components',
    'Data',
    'schemas'
);

const readJson = (filePath) =>
    JSON.parse(
        fs.readFileSync(filePath, 'utf8')
            .replace(/^\uFEFF/, '')
    );

const ajv = new Ajv({
    allErrors: true,
    strict: true
});

const templateCases = [
    ['language.json', 'language.schema.json'],
    ['alphabet.json', 'alphabet.schema.json'],
    ['animals.json', 'vocabulary.schema.json'],
    ['greetings.json', 'phrase.schema.json']
];

describe('Contributor Templates', () => {

    test.each(templateCases)(
        '%s matches %s',
        (templateFile, schemaFile) => {

            const template = readJson(
                path.join(
                    templatesDirectory,
                    templateFile
                )
            );

            const schema = readJson(
                path.join(
                    schemasDirectory,
                    schemaFile
                )
            );

            const validate = ajv.compile(schema);
            const valid = validate(template);

            expect(
                valid,
                JSON.stringify(validate.errors)
            ).toBe(true);
        }
    );

    test('new language template is disabled', () => {

        const config = readJson(
            path.join(
                templatesDirectory,
                'language.json'
            )
        );

        expect(config.enabled).toBe(false);
    });

    test('stories are disabled by default', () => {

        const config = readJson(
            path.join(
                templatesDirectory,
                'language.json'
            )
        );

        expect(config.stories.available).toBe(false);
    });

    test.each([
        'alphabet.json',
        'animals.json',
        'greetings.json'
    ])(
        '%s contains unique item IDs',
        (file) => {

            const items = readJson(
                path.join(
                    templatesDirectory,
                    file
                )
            );

            const ids = items.map(item => item.id);

            expect(new Set(ids).size)
                .toBe(ids.length);
        }
    );

    test('includes contributor documentation', () => {

        const readme = fs.readFileSync(
            path.join(
                templatesDirectory,
                'README.md'
            ),
            'utf8'
        );

        expect(readme).toContain(
            'npm run validate:content'
        );

        expect(readme).toContain(
            'npm run test:run'
        );

        expect(readme).toContain(
            'npm run build'
        );
    });

});
