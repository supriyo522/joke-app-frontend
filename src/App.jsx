import React, { useState } from "react";

function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchJoke = async () => {
    setLoading(true);
    setError("");
    setJoke(null);
    try {
      const response = await fetch("https://official-joke-api.appspot.com/random_joke");
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
    
      setJoke(data);
    } catch (err) {
      setError("Failed to fetch a joke. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}>
      <h1>Fetch a Joke</h1>
      <button onClick={fetchJoke} disabled={loading}>
        {loading ? "Fetching..." : "Get a Joke"}
      </button>

      <div style={{ marginTop: "20px" }}>
        {error && <p style={{ color: "red" }}>{error}</p>}
        {joke && (
          <div>
            <p>{joke.setup}</p>
            <p><b>{joke.punchline}</b></p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
