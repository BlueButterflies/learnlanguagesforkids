# Contributing to Learn Languages for Kids

Thank you for your interest in contributing to Learn Languages for Kids!

We are excited to hear from you and learn from your experiences. Every contribution helps us make language learning free, fun and accessible to children around the world.

Everyone is welcome to contribute, regardless of their technical experience, language, culture or background.

## Table of Contents

- [Our Mission](#our-mission)
- [Types of Contributions](#types-of-contributions)
- [Ground Rules](#ground-rules)
- [Getting Started](#getting-started)
- [Adding a New Language](#adding-a-new-language)
- [Adding Learning Content](#adding-learning-content)
- [Content Quality](#content-quality)
- [Validation and Testing](#validation-and-testing)
- [How to Contribute](#how-to-contribute)
- [Copyright and Licensing](#copyright-and-licensing)
- [Community](#community)
- [Documentation](#documentation)

## Our Mission

Learn Languages for Kids is an open-source educational project dedicated to making language learning accessible to every child.

Our principles are:

- Free education for every child.
- No mandatory accounts or registration.
- No paid learning content.
- Child-friendly learning experiences.
- Privacy by design.
- Accessibility and inclusion.
- Open-source collaboration.
- Respect for linguistic and cultural diversity.

**Free education for every child. Forever.**

## Types of Contributions

There are many ways to contribute to the project:

- Add new languages.
- Translate educational content.
- Expand vocabulary and learning categories.
- Review spelling and pronunciation.
- Correct editorial inconsistencies or inaccuracies.
- Create educational illustrations.
- Contribute fairy tales and narrated stories as support becomes available.
- Suggest new educational activities.
- Improve accessibility.
- Suggest user interface improvements.
- Report and fix bugs.
- Improve documentation.
- Write automated tests.
- Improve application performance.
- Suggest new features.

Programming experience is not required to contribute languages or educational content.

Teachers, translators, native speakers, parents, designers and developers are all welcome.

## Ground Rules

Before getting started, here are a few things we expect from contributors and that contributors should expect from others:

- Be kind, respectful and thoughtful in your conversations.
- Respect different backgrounds, cultures, perspectives and levels of experience.
- Listen to others and encourage constructive collaboration.
- Follow our [Contributor Code of Conduct](https://github.com/BlueButterflies/learnlanguagesforkids/blob/main/CODE_OF_CONDUCT.md).
- Ensure that your contribution passes all required tests before submitting a Pull Request.
- Keep contributions relevant to the educational mission of the project.
- Avoid advertising, self-promotion and unnecessary external links.
- Protect children's privacy and safety.
- Respect copyright and intellectual property rights.
- Keep educational content free and accessible.

By participating in this project, you agree to abide by its Code of Conduct.

## Getting Started

### Prerequisites

For local development, you will need:

- Git
- Node.js 24 LTS
- npm
- A text editor, such as Visual Studio Code

### Local Development

Fork the repository on GitHub.

Clone your fork and enter the project directory.

Install the dependencies:

    npm ci

Switch to the development branch:

    git switch development

Create a new contribution branch:

    git switch -c feat/my-contribution

Start the development server:

    npm run dev

## Adding a New Language

Learn Languages for Kids uses an automatic language discovery system.

You do not need to modify React components, application routing or the language registry to add a new language.

### Automatic Method

Run the interactive language generator:

    npm run create:language

The generator creates the language configuration and initial learning content files.

New languages are disabled by default until their content has been prepared and reviewed.

### Manual Method

Use the templates available in:

    templates/new-language/

Copy the template directory into:

    src/components/Data/languages/

Rename the directory using the appropriate language code and update its configuration and learning content.

For detailed instructions, read the [Adding a Language Guide](docs/adding-a-language.md).

## Adding Learning Content

Learning content is stored in JSON files.

The universal curriculum currently defines:

- 10 curriculum groups.
- 50 learning categories.
- 5 learning levels.
- 3 content types: alphabet, vocabulary and phrases.

Contributors do not need to complete every category.

Even a small collection of accurate, reviewed educational content is a valuable contribution.

Some content types and learning features are still under development. Consult the documentation before enabling new content for publication.

Read the [Adding Learning Content Guide](docs/adding-content.md) for detailed instructions.

## Content Quality

All educational content should be:

- Accurate.
- Age-appropriate.
- Educational.
- Inclusive.
- Respectful.
- Culturally sensitive.
- Suitable for language learners.
- Reviewed by a native or fluent speaker whenever possible.

Contributors should:

- Use correct spelling and grammar.
- Review pronunciation.
- Preserve stable learning item identifiers.
- Follow the appropriate JSON schemas.
- Avoid unreviewed machine translations.
- Respect linguistic and cultural differences.

Do not include:

- Personal information.
- Advertising.
- Discriminatory or inappropriate material.
- Unsafe content.
- Unlicensed copyrighted material.

## Validation and Testing

Before submitting a contribution, run the following commands.

### Content Validation

    npm run validate:content

This checks learning content against the project's JSON schemas and validation rules.

### Automated Tests

    npm run test:run

This verifies the behavior of the application and its supporting tools.

### Production Build

    npm run build

This verifies that the application can be built successfully.

All reported errors must be resolved before a contribution can be merged.

### Visual Studio Code

The repository includes JSON Schema integration for Visual Studio Code.

Contributors can benefit from:

- Property autocompletion.
- Value suggestions.
- Real-time JSON validation.
- Error highlighting.

No additional extension is required for basic JSON Schema support.

## How to Contribute

### Before Starting

Check the existing [Issues](https://github.com/BlueButterflies/learnlanguagesforkids/issues) and [Pull Requests](https://github.com/BlueButterflies/learnlanguagesforkids/pulls) to see whether someone has already reported a similar problem or proposed a similar idea.

For significant changes or new features, consider opening an Issue before starting development.

### Submitting a Pull Request

Submit your Pull Request to the `development` branch.

Include:

- A clear description of your contribution.
- The reason for the change.
- The languages and learning categories affected.
- Relevant screenshots for visual changes.
- Validation and testing results.
- Linguistic review information, where applicable.
- Sources and licenses for contributed media.

Keep contributions focused and easy to review.

Be open to constructive feedback and requested changes.

## Copyright and Licensing

Only contribute material that you have the right to distribute under compatible licensing terms.

Follow the repository's license.

When contributing third-party material, provide appropriate source, attribution and license information.

This applies to:

- Illustrations.
- Images.
- Flags.
- Audio recordings.
- Music.
- Fairy tales.
- Translations.
- Educational resources.
- Source code.

Do not assume that material found on the internet is free to reuse.

## Community

Discussions about Learn Languages for Kids take place in the repository's:

- [Issues](https://github.com/BlueButterflies/learnlanguagesforkids/issues)
- [Pull Requests](https://github.com/BlueButterflies/learnlanguagesforkids/pulls)

Everyone is welcome to participate in these conversations.

Whenever possible, keep project-related discussions public rather than contacting maintainers privately.

Keeping communication public allows everyone to benefit, collaborate and learn from the conversation.

Sensitive matters, personal information and security vulnerabilities should not be disclosed publicly.

We encourage a welcoming, supportive and respectful community.

## Documentation

Additional documentation is available here:

| Guide | Description |
| --- | --- |
| [Adding a Language](docs/adding-a-language.md) | Learn how to add a new language. |
| [Adding Learning Content](docs/adding-content.md) | Learn how to create educational content. |
| [Content Schema Reference](docs/content-schema.md) | Understand JSON structures and validation rules. |
| [New Language Templates](templates/new-language/README.md) | Get started with ready-to-use templates. |

---

Thank you for helping Learn Languages for Kids grow!

Together, we can make language learning accessible to every child around the world.

**Free education for every child. Forever.**