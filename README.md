# 🌞 Daily Motivation Dashboard

A React application that fetches a random motivational quote from an external API and allows users to like or unlike quotes. Liked quotes are stored in `localStorage`, ensuring persistence across page reloads.

---

## 📌 Project Overview

Students often need a quick dose of motivation. This dashboard provides:

- A random motivational quote
- Author name
- Like/Unlike functionality
- A list of all liked quotes
- Persistent storage using localStorage

---

## 🚀 Features

- Fetch random quote from API
- Display quote and author
- Loading state while fetching data
- Disable buttons during API call
- Toggle Like ❤️ / Unlike ❤️
- Display total number of liked quotes
- Show list of liked quotes
- Persist liked quotes using `localStorage`

---

## 🛠 Tech Stack

- React (Hooks)
- JavaScript (ES6+)
- Fetch API
- Browser localStorage

---

## 🔗 API Used
https://motivational-spark-api.vercel.app/api/quotes/random


- Method: GET
- Returns: JSON object containing `quote` and `author`

---

## 🧠 Learning Outcomes

This project demonstrates:

- API integration using `fetch`
- `useEffect` for side effects
- State management using `useState`
- Lazy state initialization
- Array state updates (add/remove items)
- Conditional rendering
- Toggle logic
- Local storage persistence
- UI state handling (loading, disabled buttons)

---

## 📂 State Management

The following states are used:

- `quote` → Stores current quote
- `author` → Stores quote author
- `loading` → Controls loading UI state
- `likedQuotes` → Stores array of liked quotes

### Lazy Initialization Example

```javascript
const [likedQuotes, setLikedQuotes] = useState(() => {
  const saved = localStorage.getItem("likedQuotes");
  return saved ? JSON.parse(saved) : [];
});