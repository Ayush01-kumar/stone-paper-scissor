# ✊ Stone Paper Scissors – Interactive Game

**Stone Paper Scissors** is an interactive frontend game built using **React.js and JavaScript**, where players can enjoy the classic Stone, Paper, Scissors experience through a web interface.

The project focuses on building an interactive React application while understanding component-based architecture, JavaScript logic, state management, and modern frontend development using Vite.

---

## 🎮 About the Game

Stone Paper Scissors is a classic decision-making game played between a player and the computer.

Both sides choose one of three options:

- ✊ **Stone** – Beats Scissors
- 📄 **Paper** – Beats Stone
- ✂️ **Scissors** – Beats Paper

The game compares both selections and determines the winner based on the traditional rules.

---

## ✨ Features

- 🎮 **Interactive Gameplay** – Play the classic Stone Paper Scissors game.
- 🤖 **Computer Opponent** – Play against computer-generated choices.
- ⚡ **Instant Results** – Determine the winner by comparing both selections.
- 🧠 **Game Logic** – Implements the traditional Stone Paper Scissors rules.
- ⚛️ **React Components** – Built using React's component-based architecture.
- 🔄 **Dynamic UI** – Updates the interface based on game interactions.
- 🚀 **Fast Development** – Uses Vite for a fast development environment.
- 🧹 **Code Quality** – ESLint is configured for maintaining code consistency.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js 19 | Component-based UI development |
| JavaScript | Game logic and functionality |
| HTML5 | Webpage structure |
| CSS3 | Styling and presentation |
| Vite 8 | Development server and build tool |
| ESLint 9 | Code quality and linting |
| npm | Package and dependency management |
| Git & GitHub | Version control |

---

## 🔄 Game Flowchart

The following flowchart illustrates the basic working logic of the Stone Paper Scissors game.

```mermaid
flowchart TD
    A([Start Game]) --> B[Display Game Interface]

    B --> C[Player Selects an Option]

    C --> D{Valid Selection?}

    D -->|No| C
    D -->|Yes| E[Generate Computer Choice]

    E --> F[Compare Both Choices]

    F --> G{Compare Selections}

    G -->|Same Choice| H[It's a Draw]
    G -->|Player Wins| I[Player Wins]
    G -->|Computer Wins| J[Computer Wins]

    H --> K[Display Result]
    I --> K
    J --> K

    K --> L{Play Again?}

    L -->|Yes| B
    L -->|No| M([End Game])

    style A fill:#d1fae5,stroke:#059669,color:#065f46
    style M fill:#d1fae5,stroke:#059669,color:#065f46
    style K fill:#dbeafe,stroke:#2563eb,color:#1e40af
```

---

## 🧠 Game Rules

The game follows three basic rules:

| Player's Choice | Computer's Choice | Result |
|---|---|---|
| Stone | Scissors | Player Wins |
| Paper | Stone | Player Wins |
| Scissors | Paper | Player Wins |
| Stone | Paper | Computer Wins |
| Paper | Scissors | Computer Wins |
| Scissors | Stone | Computer Wins |
| Same Choice | Same Choice | Draw |

---

## 📂 Project Structure

The repository follows a React and Vite-based project structure.

```text
stone-paper-scissor/
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   └── Application source code
│
├── .gitignore
│
├── eslint.config.js
│
├── index.html
│
├── package.json
│
├── package-lock.json
│
├── vite.config.js
│
└── README.md
```

---

## ⚙️ Installation & Setup

Follow these steps to run the project on your local machine.

### 1. Clone the Repository

```bash
git clone https://github.com/Ayush01-kumar/stone-paper-scissor.git
```

### 2. Navigate to the Project Directory

```bash
cd stone-paper-scissor
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

Vite will provide a local development URL, usually:

```text
http://localhost:5173/
```

Open the URL in your browser to start playing!

---

## 📜 Available Scripts

The project includes the following npm scripts:

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the application for production |
| `npm run lint` | Runs ESLint to check code quality |
| `npm run preview` | Previews the production build locally |

---

## 🎯 Learning Outcomes

Building this project helped explore and practice:

- Understanding React.js fundamentals.
- Working with functional components.
- Understanding component-based architecture.
- Writing JavaScript game logic.
- Implementing conditional statements.
- Managing interactive UI updates.
- Understanding user interactions and event handling.
- Working with Vite and modern frontend tooling.
- Maintaining code quality using ESLint.
- Managing projects using Git and GitHub.

---

## 🔮 Future Improvements

Some ideas for future enhancements include:

- 🏆 Scoreboard to track player and computer wins.
- ⏱️ Game timer and countdown.
- 🎨 Improved animations and visual effects.
- 📱 Enhanced responsive design for mobile devices.
- 🔊 Sound effects for game interactions.
- 📊 Game statistics and match history.
- 🌙 Dark and light theme support.

---

## 👨‍💻 Author

**Ayush Rajput**

Frontend Developer | React.js | JavaScript

---

## ⭐ Acknowledgement

This project was created as a practical way to explore React.js and strengthen frontend development fundamentals through an interactive game.

It provided an opportunity to understand how JavaScript logic and React components work together to create dynamic web applications.

**Thanks for visiting this repository! Happy Gaming!** 🎮
