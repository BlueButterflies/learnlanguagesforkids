
# Adding Learning Content

Learning content is stored in JSON files.

Contributors do not need React or JavaScript
knowledge to add educational material.

## Content Location

    src/components/Data/languages/

Each language has its own directory.

## Universal Curriculum

The project defines 50 learning categories
organized into 10 curriculum groups.

| Group | Category examples |
| --- | --- |
| Foundations | Alphabet, Numbers, Colors |
| Nature and Environment | Animals, Insects, Weather |
| Daily Life | Family, Body Parts, Clothes |
| Food and Drinks | Fruits, Vegetables, Meals |
| Society and City | Transport, Professions, School |
| Time and Calendar | Months, Clock, Daily Routine |
| Geography and Science | Countries, Space, Dinosaurs |
| Creativity and Activities | Sports, Music, Art |
| Communication | Greetings, Questions, Emotions |
| Grammar | Verbs, Adjectives, Sentences |

The complete curriculum is available in:

    src/components/Data/curriculum/categories.json

Use the exact category ID as the JSON filename.

## Content Types

The project defines three content types:

- Alphabet.
- Vocabulary.
- Phrase.

### Alphabet

Example alphabet.json:

    [
        {
            "id": "a",
            "letter": "A",
            "lowercase": "a",
            "level": 1
        }
    ]

The lowercase property is optional.

### Vocabulary

Example animals.json:

    [
        {
            "id": "dog",
            "word": "Dog",
            "icon": "🐶",
            "level": 1
        }
    ]

### Phrase

Example greetings.json:

    [
        {
            "id": "good-morning",
            "phrase": "Good morning!",
            "icon": "☀️",
            "level": 1
        }
    ]

Phrase content can be validated, but its application
renderer is still under development.

## Learning Levels

| Level | Name |
| --- | --- |
| 1 | Beginner |
| 2 | Explorer |
| 3 | Adventurer |
| 4 | Discoverer |
| 5 | Expert |

Levels describe increasing learning complexity.

They are not formal language certifications
or CEFR equivalencies.

The level property is optional.

Level-based navigation is planned.

## Stable Identifiers

Every learning item requires an ID.

Use lowercase letters, numbers and hyphens.

Examples:

- dog
- red
- good-morning
- number-10

IDs must be unique within each category.

Use equivalent semantic IDs across languages
when the concepts are genuinely equivalent.

Avoid changing existing IDs without a clear reason.

Do not force equivalence between culturally
or linguistically different concepts.

## Pronunciation Overrides

The optional pronunciation property can provide
alternative text for speech synthesis.

Example:

    {
        "id": "a",
        "letter": "A",
        "pronunciation": "ay"
    }

Always test pronunciation in the target language.

Pronunciation overrides are spoken text,
not guaranteed phonetic instructions.

## Images and Icons

The icon property supports text and emoji.

The image property is reserved for image references.

Image rendering and asset validation are still
under development.

Only use appropriately licensed assets.

## Educational Quality

Prefer:

- Familiar words.
- Clear expressions.
- Age-appropriate examples.
- Accurate spelling.
- Natural pronunciation.
- Inclusive and respectful content.

Avoid:

- Unreviewed machine translations.
- Advertising.
- Personal information.
- Inappropriate language.
- Copyright infringement.

## Visual Studio Code

The repository includes JSON Schema associations.

Visual Studio Code can provide:

- Property suggestions.
- Value suggestions.
- Schema validation.
- Error highlighting.

## Validation

Run:

    npm run validate:content

Then run:

    npm run test:run
    npm run build

Fix all errors before submitting a Pull Request.

## Further Reading

- [Adding a Language](adding-a-language.md)
- [Content Schema](content-schema.md)
- [Contribution Guidelines](../CONTRIBUTING.md)
