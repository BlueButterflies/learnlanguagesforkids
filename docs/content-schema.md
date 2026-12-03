
# Content Schema Reference

Learn Languages for Kids uses JSON Schema Draft-07
to define language configuration and learning content.

Schemas are located in:

    src/components/Data/schemas/

## Available Schemas

| Schema | Purpose |
| --- | --- |
| language.schema.json | Language configuration |
| alphabet.schema.json | Alphabet items |
| vocabulary.schema.json | Vocabulary items |
| phrase.schema.json | Phrase items |

The schema files are the authoritative
structural definitions.

## Language Configuration

File: language.json

Root type: object.

| Property | Type | Required |
| --- | --- | --- |
| code | string | Yes |
| locale | string | Yes |
| language | string | Yes |
| nativeName | string | Yes |
| title | string | Yes |
| description | string | Yes |
| flag | string | Yes |
| color | string | Yes |
| direction | string | No |
| enabled | boolean | Yes |
| order | integer | No |
| stories | object | No |

### Constraints

- code must match the language folder name.
- locale must be structurally valid.
- color must be a six-digit hexadecimal color.
- direction must be ltr or rtl.
- order must be at least 1.
- Unknown properties are not allowed.

### Stories Configuration

When stories is present, all of these
properties are required:

| Property | Type |
| --- | --- |
| title | string |
| description | string |
| icon | string |
| color | string |
| available | boolean |

Narrated stories are planned for a later phase.

Keep available set to false until supported.

## Alphabet Schema

Root type: array.

| Property | Type | Required |
| --- | --- | --- |
| id | string | Yes |
| letter | string | Yes |
| lowercase | string | No |
| level | integer | No |
| pronunciation | string | No |

## Vocabulary Schema

Root type: array.

| Property | Type | Required |
| --- | --- | --- |
| id | string | Yes |
| word | string | Yes |
| icon | string | No |
| image | string | No |
| level | integer | No |
| pronunciation | string | No |
| example | string | No |

## Phrase Schema

Root type: array.

| Property | Type | Required |
| --- | --- | --- |
| id | string | Yes |
| phrase | string | Yes |
| icon | string | No |
| image | string | No |
| level | integer | No |
| pronunciation | string | No |

## Identifier Rules

Learning item IDs must match:

    ^[a-z0-9]+(-[a-z0-9]+)*$

IDs must be unique within each category.

## Language Code Rules

Language codes must match:

    ^[a-z]{2,3}(-[a-z0-9]{2,8})*$

Language codes must also match their folder names.

This pattern defines project identifiers and
is not a complete BCP 47 validator.

## Learning Levels

The optional level property accepts
integer values from 1 to 5.

The intended default learning level is 1.

## Default Values

JSON Schema default values are annotations.

They are not automatically inserted into
the original JSON files by the content validator.

The application must handle missing optional
properties where appropriate.

## Automatic Discovery

Language directories are discovered at build time.

Non-empty categories are discovered from
recognized curriculum JSON files.

Empty categories are not displayed.

A new deployment is required to publish
new languages and content.

## Validation Layers

### Editor Validation

Visual Studio Code uses the repository schemas.

### Content Validation

    npm run validate:content

The validator checks:

- JSON syntax.
- Schema compliance.
- Required properties.
- Unknown properties.
- Duplicate item IDs.
- Learning levels.
- Known curriculum categories.
- Language folder consistency.
- Locale structure.
- Non-empty content for enabled languages.

### Automated Testing

    npm run test:run

### Production Build

    npm run build

## Current Limitations

Schema compliance does not guarantee:

- Linguistic accuracy.
- Correct pronunciation.
- Copyright compliance.
- Media file existence.
- Safe media content.
- Complete accessibility.
- Full RTL layout support.
- Rendering of every optional content property.

Phrase rendering, level navigation, image rendering
and narrated stories are still under development.

Human review remains essential.

## Related Documentation

- [Adding a Language](adding-a-language.md)
- [Adding Content](adding-content.md)
- [Contribution Guidelines](../CONTRIBUTING.md)
