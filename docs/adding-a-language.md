
# Adding a New Language

Learn Languages for Kids uses an automatic
language discovery system.

New languages can be added without modifying
the React application or its routing.

## Option A: Automatic Generator

From the project root, run:

    npm run create:language

The generator will request:

- Language code.
- English language name.
- Native language name.
- Locale.
- Reading direction.
- Card color.
- Local flag path.

Review the generated configuration and confirm
the operation.

The generator creates a new language directory
with the initial JSON files.

New languages are disabled by default.

## Option B: Manual Templates

Copy the directory:

    templates/new-language/

Into:

    src/components/Data/languages/

Rename the copied directory using the
appropriate language code.

Do not overwrite existing languages.

Replace all placeholder values and English
example content with target-language content.

## Language Codes

Examples:

| Language | Code | Locale |
| --- | --- | --- |
| French | fr | fr-FR |
| Spanish | es | es-ES |
| Japanese | ja | ja-JP |
| Arabic | ar | ar-SA |
| Brazilian Portuguese | pt-br | pt-BR |

The language code must match the directory name.

Use lowercase codes.

The locale must be appropriate for pronunciation.

## Directory Structure

Example:

    languages/
        fr/
            language.json
            alphabet.json
            animals.json
            greetings.json

Only language.json is always required.

Learning categories are optional, but an enabled
language must contain at least one valid,
non-empty category.

## Language Configuration

Example:

    {
        "code": "fr",
        "locale": "fr-FR",
        "language": "French",
        "nativeName": "Français",
        "title": "Learn French",
        "description": "Choose your next adventure.",
        "flag": "/flags/fr.svg",
        "color": "#DFEAF6",
        "direction": "ltr",
        "enabled": false,
        "order": 999
    }

See the content schema reference for all properties.

## Flag Images

Use a suitable local SVG image.

For example:

    public/flags/fr.svg

The corresponding configuration path is:

    /flags/fr.svg

Include the source and license information.

The generator does not create flag images.

## Writing Systems

Unicode characters are supported in JSON content.

Languages may use Latin, Cyrillic, Arabic,
Hebrew, Japanese or other writing systems.

The direction property accepts:

- ltr: left to right.
- rtl: right to left.

Full RTL interface support is still under development.

## Learning Categories

You do not need to complete every category.

Start with a small collection of accurate,
reviewed learning content.

Available categories are defined in:

    src/components/Data/curriculum/categories.json

See [Adding Content](adding-content.md).

## Pronunciation

Pronunciation uses browser speech synthesis.

The configured locale helps select a suitable voice.

Voice availability and quality depend on the
browser, operating system and installed voices.

A female voice is preferred when a matching
preferred voice is available, but is not guaranteed.

## Validation

Run:

    npm run validate:content

Resolve all reported errors.

## Reviewing the Language

Keep enabled set to false while preparing content.

For local testing, temporarily enable the language
after adding valid content.

Run:

    npm run dev

Review:

- Language name and flag.
- Learning categories.
- Text rendering.
- Pronunciation.
- Mobile layout.
- Accessibility.

Only publish categories supported by the application.

Phrase rendering and full RTL support are still
under development.

## Publishing

A language should only be enabled for publication
after its content and application behavior
have been reviewed.

Run:

    npm run validate:content
    npm run test:run
    npm run build

Submit a Pull Request to the development branch.

## Further Reading

- [Adding Content](adding-content.md)
- [Content Schema](content-schema.md)
- [Contribution Guidelines](../CONTRIBUTING.md)
