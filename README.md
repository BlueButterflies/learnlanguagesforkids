# 🌍 Learn Languages for Kids

**Small steps, big adventures!**

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white)
![Vitest](https://img.shields.io/badge/Testing-Vitest-6E9F18?logo=vitest&logoColor=white)
![Open Source](https://img.shields.io/badge/Open%20Source-Welcome-success)
![Content License](https://img.shields.io/badge/Content-CC%20BY--NC--SA%204.0-blue)

## 📖 About the Project

Learn Languages for Kids is an open-source educational project designed to help children discover new languages through words, illustrations, pronunciation and, in the future, narrated fairy tales and interactive activities.

Our goal is to create a playful, accessible and welcoming learning environment where children can explore languages at their own pace.

We believe that education should be accessible to every child, regardless of their background, location or financial circumstances.

**Free education for every child. Forever.**

## 💚 Our Principles

- Free educational content.
- No mandatory accounts or registration.
- No paid learning content.
- No advertising as a project goal.
- Child-friendly learning experiences.
- Privacy by design.
- Accessibility and inclusion.
- Respect for linguistic and cultural diversity.
- Open-source collaboration.

## 🌐 Languages

| Language | Native Name | Status |
| --- | --- | --- |
| 🇬🇧 English | English | Available |
| 🇧🇬 Bulgarian | Български | Coming soon |
| 🇮🇹 Italian | Italiano | Coming soon |
| 🇩🇪 German | Deutsch | Coming soon |

New languages are always welcome.

Thanks to our automatic language discovery system, contributors can add new languages without modifying React components, application routing or the language registry.

## ✨ Features

### Currently Available

- Responsive and child-friendly interface.
- Alphabet learning.
- Vocabulary learning.
- Emoji-based educational illustrations.
- Multilingual content architecture.
- Text-to-speech pronunciation.
- Automatic pronunciation on mouse hover.
- Manual pronunciation controls.
- Persistent audio preferences.
- Automatic language discovery.
- Automatic learning category discovery.
- Interactive language generator.
- Contributor templates.
- JSON Schema validation.
- Visual Studio Code IntelliSense integration.
- Automated testing.

### Planned Features

- Extended multilingual learning content.
- Curriculum group navigation.
- Learning level navigation.
- Narrated fairy tales.
- Synchronized story text and audio.
- Educational quizzes.
- Interactive learning games.
- Automatic learning progress restoration.
- Personalized review activities.
- Extended accessibility support.
- Right-to-left language support.
- Progressive Web App (PWA).
- Offline learning.
- Optional donations for adults.

All educational content will remain free.

## 🎓 Extended Learning Curriculum

The project defines a universal curriculum designed to support multiple languages and different learning stages.

The curriculum includes:

- 10 learning groups.
- 50 learning categories.
- 5 learning levels.
- 3 content types: alphabet, vocabulary and phrases.

### Learning Groups

| Group | Examples |
| --- | --- |
| 🔤 Foundations | Alphabet, Numbers, Colors |
| 🌳 Nature and Environment | Animals, Insects, Weather |
| 🏡 Daily Life | Family, Body Parts, Clothes |
| 🍎 Food and Drinks | Fruits, Vegetables, Meals |
| 🏙️ Society and City | Transport, Professions, School |
| 🕒 Time and Calendar | Months, Clock, Daily Routine |
| 🌍 Geography and Science | Countries, Space, Dinosaurs |
| 🎨 Creativity and Activities | Sports, Music, Art |
| 💬 Communication | Greetings, Questions, Emotions |
| 📝 Grammar | Verbs, Adjectives, Sentences |

### Learning Levels

| Level | Name |
| --- | --- |
| 🌱 Level 1 | Beginner |
| 🌿 Level 2 | Explorer |
| 🌷 Level 3 | Adventurer |
| 🌳 Level 4 | Discoverer |
| ⭐ Level 5 | Expert |

These levels describe increasing learning complexity and are not formal language certifications.

The curriculum architecture is implemented, while educational content and the extended learning interface are being developed progressively.

## 🛠️ Technologies Used

| Technology | Purpose |
| --- | --- |
| JavaScript | Application logic |
| HTML5 | Web structure |
| CSS3 | Styling and responsive design |
| React | User interface |
| Vite | Development and build tools |
| React Router | Application navigation |
| Bootstrap | Responsive styling |
| React Bootstrap | UI components |
| Tachyons | Utility CSS |
| React Text to Speech | Pronunciation |
| Web Speech API | Browser speech synthesis |
| LocalStorage | Local preferences |
| JSON Schema | Content structure |
| AJV | Content validation |
| Vitest | Automated testing |
| React Testing Library | Component testing |
| Node.js | Development tools and scripts |
| npm | Dependency management |

## 🚀 Getting Started

### Prerequisites

Make sure you have the following tools installed:

- Git
- Node.js 24 LTS
- npm

### Installation

Clone the repository:

    git clone https://github.com/BlueButterflies/learnlanguagesforkids.git

Enter the project directory:

    cd learnlanguagesforkids

To work with the latest development version:

    git switch development

Install the dependencies:

    npm ci

Start the development server:

    npm run dev

Open the local address displayed in your terminal.

The default development address is:

    http://localhost:5173

### Production Build

Create a production build:

    npm run build

Preview the production build locally:

    npm run preview

## 💻 Available Commands

| Command | Description |
| --- | --- |
| npm run dev | Start the development server |
| npm start | Start the development server |
| npm run build | Create a production build |
| npm run preview | Preview the production build |
| npm test | Run tests in watch mode |
| npm run test:run | Run all automated tests |
| npm run validate:content | Validate educational content |
| npm run create:language | Create a new language interactively |

## 📂 Project Structure

    learnlanguagesforkids/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Audio/
    │   │   ├── Data/
    │   │   │   ├── curriculum/
    │   │   │   ├── languages/
    │   │   │   └── schemas/
    │   │   ├── Footer/
    │   │   ├── Home/
    │   │   ├── Languages/
    │   │   ├── Learning/
    │   │   ├── Navigation/
    │   │   └── Stories/
    │   ├── hooks/
    │   └── utils/
    ├── scripts/
    ├── templates/
    ├── docs/
    ├── .vscode/
    ├── CONTRIBUTING.md
    ├── CODE_OF_CONDUCT.md
    └── README.md

## 🤝 How to Contribute

Everyone is welcome to contribute!

You do not need programming experience to help improve the educational content.

You can contribute by:

- Adding new languages.
- Translating learning content.
- Expanding vocabulary.
- Reviewing pronunciation and spelling.
- Creating educational illustrations.
- Contributing appropriately licensed stories.
- Improving accessibility.
- Suggesting educational activities.
- Reporting bugs.
- Improving documentation.
- Writing automated tests.
- Improving the application.

### Add a New Language

Use the interactive generator:

    npm run create:language

Alternatively, use the manual templates located in:

    templates/new-language/

New languages are discovered automatically at build time.

### Contributor Documentation

| Guide | Description |
| --- | --- |
| [Contribution Guidelines](CONTRIBUTING.md) | Learn how to contribute |
| [Adding a Language](docs/adding-a-language.md) | Create a new language |
| [Adding Learning Content](docs/adding-content.md) | Expand educational content |
| [Content Schema Reference](docs/content-schema.md) | Understand JSON structures |
| [New Language Templates](templates/new-language/README.md) | Ready-to-use templates |
| [Code of Conduct](CODE_OF_CONDUCT.md) | Community guidelines |

### Before Submitting a Contribution

Run the following commands:

    npm run validate:content
    npm run test:run
    npm run build

Submit your Pull Request to the `development` branch.

## 🔊 Pronunciation

Learn Languages for Kids uses browser-based speech synthesis to pronounce educational content.

The application attempts to select a suitable voice based on the configured language and locale.

A female voice is preferred when an appropriate preferred voice is available.

Voice availability, pronunciation quality and offline support depend on the browser, operating system and installed voices.

Some speech synthesis voices may require an internet connection.

## 🔒 Privacy

Protecting children's privacy is an important principle of this project.

The application does not require user accounts or registration.

Audio preferences are stored locally in the browser.

Future learning progress features are intended to use local storage without requiring a personal account.

Some external resources and browser speech synthesis services may require network access.

Privacy and offline capabilities will continue to be improved throughout development.

## 🗺️ Development Roadmap

| Phase | Description | Status |
| --- | --- | --- |
| 1 | Migration to Vite | Completed |
| 2 | Child-friendly UI redesign | Completed |
| 3 | Multilingual application architecture | Completed |
| 4 | Pronunciation and audio system | Completed |
| 5 | Extended Learning architecture | In progress |
| 6 | Multilingual educational content | Planned |
| 7 | Narrated fairy tales | Planned |
| 8 | Quizzes and educational games | Planned |
| 9 | Learning progress and review | Planned |
| 10 | Optional donations | Planned |
| 11 | Privacy, accessibility and security | Planned |
| 12 | PWA and offline learning | Planned |
| 13 | Public release | Planned |

## 📜 Licenses

### Educational Content

Educational content is released under the [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License (CC BY-NC-SA 4.0)](https://creativecommons.org/licenses/by-nc-sa/4.0/), unless otherwise indicated.

### Software and Third-Party Resources

Refer to the repository's applicable license files and notices for details concerning software licensing, attribution, contribution terms and third-party permissions.

Third-party resources may be subject to their own licensing terms.

Contributors must ensure that submitted material can be distributed under compatible licensing conditions.

## 👥 Community

Join the conversation:

- [GitHub Issues](https://github.com/BlueButterflies/learnlanguagesforkids/issues)
- [Pull Requests](https://github.com/BlueButterflies/learnlanguagesforkids/pulls)
- [Contribution Guidelines](CONTRIBUTING.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)

We welcome contributors from all backgrounds and levels of experience.

## ❤️ Acknowledgments

Learn Languages for Kids was created by [@BlueButterflies](https://github.com/BlueButterflies).

Thank you to everyone who decides to contribute to this educational project.

Every translation, illustration, suggestion and improvement helps us create a better learning experience for children around the world.

---

🌱 **Free education for every child. Forever.**

Made with ❤️ for curious little minds.