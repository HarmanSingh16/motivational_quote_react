import { useEffect, useState } from "react";

function App() {
  const [quote, setQuote] = useState(null);
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);
  const [likedQuotes, setLikedQuotes] = useState(() => {
    const saved = localStorage.getItem("likedQuotes");
    return saved ? JSON.parse(saved) : [];
  });

  // Fetch quote
  const fetchQuote = async () => {
    try {
      setLoading(true);

      const response = await fetch("https://motivational-spark-api.vercel.app/api/quotes/random");
      const data = await response.json();

      setQuote(data.quote);
      setAuthor(data.author);
    } 
    
    catch (error) {
      console.error("Error fetching quote:", error);
    }

    finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  useEffect(() => {
    localStorage.setItem("likedQuotes", JSON.stringify(likedQuotes));
  }, [likedQuotes]);

  const toggleLike = () => {
    if (!quote) return;

    const exists = likedQuotes.find((q) => q.content === quote);

    if (exists) {
      setLikedQuotes(likedQuotes.filter((q) => q.content !== quote));
    } else {
      setLikedQuotes([...likedQuotes, { content: quote, author }]);
    }
  };

  const isLiked = likedQuotes.some((q) => q.content === quote);

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>🌞 Daily Motivation Dashboard</h1>

      {loading ? (
        <p>Loading quote...</p>
      ) : (
        <>
          <blockquote>
            <p style={{ fontSize: "20px" }}>"{quote}"</p>
            <footer>- {author}</footer>
          </blockquote>

          <button onClick={fetchQuote} disabled={loading}>
            New Quote
          </button>

          <button onClick={toggleLike} disabled={loading} style={{ marginLeft: "10px" }}>
            {isLiked ? "Unlike ❤️" : "Like ❤️"}
          </button>
        </>
      )}

      <hr />

      <h2>❤️ Liked Quotes ({likedQuotes.length})</h2>

      {likedQuotes.length === 0 && <p>No liked quotes yet.</p>}

      <ul>
        {likedQuotes.map((q, index) => (
          <li key={index}>
            "{q.content}" - {q.author}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;