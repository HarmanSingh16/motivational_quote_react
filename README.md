# 🌞 Daily Motivation Dashboard

A React application that fetches random motivational quotes from an
external API and allows users to like/unlike quotes.\
Liked quotes are stored in `localStorage`, ensuring persistence across
page reloads.

------------------------------------------------------------------------

## 📌 Project Overview

This dashboard provides a simple and interactive way to receive daily
motivation.

Users can: - Fetch a random quote - View the quote and author - Like or
unlike quotes - View all liked quotes - See total liked count - Retain
liked quotes after refreshing the page

------------------------------------------------------------------------

## 🚀 Features

-   Random quote fetching via API\
-   Loading state handling\
-   Disabled buttons during fetch\
-   Like ❤️ / Unlike ❤️ toggle system\
-   Dynamic liked count display\
-   List of all liked quotes\
-   Persistent storage using `localStorage`

------------------------------------------------------------------------

## 🛠 Tech Stack

-   React (Hooks)
-   JavaScript (ES6+)
-   Fetch API
-   Browser localStorage

------------------------------------------------------------------------

## 🔌 API Used

**Endpoint:**\
https://motivational-spark-api.vercel.app/api/quotes/random

-   Method: `GET`
-   Returns: JSON object with `quote` and `author`

------------------------------------------------------------------------

## 🧠 Core Concepts Demonstrated

-   `useState` for state management\
-   `useEffect` for side effects\
-   Async/await for API handling\
-   Conditional rendering\
-   Array state updates (add/remove)\
-   Toggle logic\
-   Lazy state initialization\
-   Data persistence with `localStorage`

------------------------------------------------------------------------

## 🔄 State Structure

-   `quote` → stores current quote\
-   `author` → stores quote author\
-   `loading` → manages UI loading state\
-   `likedQuotes` → array of liked quotes

------------------------------------------------------------------------

## 💾 Lazy Initialization Example

``` javascript
const [likedQuotes, setLikedQuotes] = useState(() => {
  const saved = localStorage.getItem("likedQuotes");
  return saved ? JSON.parse(saved) : [];
});
```

------------------------------------------------------------------------

## ❤️ Like Toggle Logic

``` javascript
const exists = likedQuotes.find((q) => q.content === quote);

if (exists) {
  setLikedQuotes(likedQuotes.filter((q) => q.content !== quote));
} else {
  setLikedQuotes([...likedQuotes, { content: quote, author }]);
}
```

------------------------------------------------------------------------

## 🎯 Conditional Rendering

-   Displays "Loading quote..." while fetching\
-   Disables buttons during API call\
-   Shows empty state message if no liked quotes\
-   Dynamically updates Like/Unlike button text

------------------------------------------------------------------------

## 📊 Evaluation Criteria Mapping

  Criteria                 Implementation
  ------------------------ ----------------------------
  API Integration          Fetch API with async/await
  State Management         useState & useEffect
  Interactivity            Like toggle & fetch button
  Conditional Rendering    Loading & empty states
  UI Clarity & Structure   Structured layout
  Code Readability         Clean and organized logic

------------------------------------------------------------------------

## ✅ Conclusion

This project demonstrates practical understanding of React hooks, API
integration, state management, conditional rendering, and persistent
client-side storage while maintaining clear UI structure and readable
code.
