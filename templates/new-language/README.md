
# New Language Template

Thank you for helping make language learning free
and accessible to every child around the world!

## Getting Started

You do not need React or JavaScript knowledge
to contribute learning content.

### Step 1: Copy the template

Copy this template folder into:

`src/components/Data/languages/`

Rename the copied folder using your language code.

Examples:

- fr - French
- es - Spanish
- pt-br - Brazilian Portuguese
- ja - Japanese
- ar - Arabic

Do not overwrite an existing language directory.

### Step 2: Configure your language

Open `language.json` and replace the placeholder values.

Make sure:

- The code matches the folder name.
- The locale is appropriate for the language.
- The native name uses the correct writing system.
- The flag path points to an appropriate local image.
- The reading direction is correct.
- The enabled property remains false during development.

### Step 3: Add learning content

The template includes:

- alphabet.json
- animals.json
- greetings.json

These files contain English examples.

Replace the examples with reviewed content in
your target language.

You can remove categories that are not appropriate
or leave their arrays empty.

You do not need to complete every category.

### Step 4: Follow the content rules

- Use valid JSON.
- Use UTF-8 encoding.
- Keep item IDs unique within each category.
- Preserve semantic IDs when concepts are equivalent.
- Use lowercase IDs separated by hyphens.
- Use learning levels between 1 and 5.
- Use child-friendly words and expressions.
- Review spelling and pronunciation.
- Do not include personal information.
- Do not include copyrighted material without permission.

### Step 5: Validate your content

From the project root, run:

    npm run validate:content

Fix all reported errors before continuing.

### Step 6: Review the application

Run:

    npm run dev

Check the language name, flag, layout and pronunciation.

Keep the language disabled until its content and
application behavior have been reviewed.

Phrase categories require the corresponding application
renderer before they can be published.

### Step 7: Run the tests

    npm run test:run
    npm run build

### Step 8: Submit your contribution

Open a Pull Request describing:

- The language you added or updated.
- The categories included.
- The linguistic review performed.
- The sources and licenses of any media assets.
- The validation and testing results.

## Our Mission

Free education for every child. Forever.
