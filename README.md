# 🎮 Memory Game — README

![React](https://img.shields.io/badge/React-Frontend-blue) ![Vite](https://img.shields.io/badge/Vite-Build%20Tool-purple) ![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow) ![Status](https://img.shields.io/badge/Status-Completed-success)

## 🖼 Preview

A clean emoji-based memory game built to practice **React fundamentals, component architecture, and state management**.

> Flip cards, match all emoji pairs, and complete the board in as few moves as possible ✨

![Memory Game Screenshot](https://via.placeholder.com/600x300.png?text=Memory+Game+Preview)

---

## ✨ Features

* 🃏 Flip and match emoji cards
* 🎯 Game setup form
* 🏆 Win screen
* ♿ Accessibility support
* 🔁 Restart game
* ⚡ Fast development with Vite

---

## 🛠 Tech Stack

* **React** — component-based UI
* **Vite** — development server and bundler
* **JavaScript (ES6+)**
* **CSS** — styling and layout
* **html-entities** — emoji decoding

---

## 📁 Project Structure

```text
src/
│
├── App.jsx
├── main.jsx
├── index.css
│
├── components/
│   ├── Form.jsx
│   ├── MemoryCard.jsx
│   ├── EmojiButton.jsx
│   ├── GameOver.jsx
│   └── AssistiveTechInfo.jsx
```

---

## 🚀 Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

---

## 🧠 How the Project Works

* `App.jsx` manages the main game logic and state.
* `MemoryCard.jsx` renders the card grid.
* `EmojiButton.jsx` renders each individual card.
* `Form.jsx` handles setup options.
* `GameOver.jsx` shows the win screen.

---

## 💼 Why This Project Matters

* Demonstrates React state management and component communication
* Conditional rendering and event handling
* Reusable UI components with accessibility in mind
* Portfolio-ready code structure and documentation

---

## 📚 What I Learned

* Managing state with `useState` and `useEffect`
* Component-based architecture and props passing
* Handling game logic in React
* Accessibility best practices for screen readers
* Working with Vite for fast development

---

## 🚀 Future Improvements

* Add timer and move counter ⏱️
* Add multiple levels of difficulty 🔥
* Add animations for card flips and matches ✨
* Store high scores using localStorage 💾
* Deploy live version for online play 🌐
