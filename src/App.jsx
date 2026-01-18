import { useEffect, useState } from "react";
import QuoteCard from "./components/QuoteCard";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer"; // new footer component

function App() {
  const [quotes, setQuotes] = useState([]);
  const [filteredQuotes, setFilteredQuotes] = useState([]);
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [favorites, setFavorites] = useState(JSON.parse(localStorage.getItem("favorites")) || []);
  const [darkMode, setDarkMode] = useState(false);

  const categories = ["All", "Motivational", "Tech", "Life"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const fallbackQuotes = [
    { text: "Stay consistent. Success will follow.", author: "QuoteSpark", category: "Motivational" },
    { text: "Small steps every day lead to big results.", author: "QuoteSpark", category: "Motivational" },
    { text: "Code today. Improve tomorrow.", author: "QuoteSpark", category: "Tech" },
    { text: "Never stop learning.", author: "QuoteSpark", category: "Tech" },
    { text: "Believe in yourself.", author: "QuoteSpark", category: "Motivational" },
    { text: "Persistence beats resistance.", author: "QuoteSpark", category: "Motivational" },
    { text: "Dream big, act bigger.", author: "QuoteSpark", category: "Life" },
    { text: "Challenges make you stronger.", author: "QuoteSpark", category: "Life" },
    { text: "Fail fast, learn faster.", author: "QuoteSpark", category: "Tech" },
    { text: "Do it with passion.", author: "QuoteSpark", category: "Life" },
    { text: "Focus on what matters.", author: "QuoteSpark", category: "Life" },
    { text: "Keep moving forward.", author: "QuoteSpark", category: "Motivational" },
    { text: "Consistency is key.", author: "QuoteSpark", category: "Motivational" },
    { text: "Hard work pays off.", author: "QuoteSpark", category: "Life" },
    { text: "Be the change.", author: "QuoteSpark", category: "Motivational" },
    { text: "Turn ideas into action.", author: "QuoteSpark", category: "Tech" },
    { text: "Your effort defines you.", author: "QuoteSpark", category: "Motivational" },
    { text: "Think big, start small.", author: "QuoteSpark", category: "Life" },
    { text: "Stay humble, stay hungry.", author: "QuoteSpark", category: "Motivational" },
    { text: "Success is a journey.", author: "QuoteSpark", category: "Life" },
  ];

  // Fetch quotes
  useEffect(() => {
    fetch("https://api.allorigins.win/raw?url=https://type.fit/api/quotes")
      .then(res => res.json())
      .then(data => {
        const tagged = data.map(q => ({
          ...q,
          category: categories[Math.floor(Math.random() * (categories.length - 1)) + 1]
        }));
        setQuotes(tagged.length >= 20 ? tagged : fallbackQuotes);
        setFilteredQuotes(tagged.length >= 20 ? tagged : fallbackQuotes);
        setIndex(Math.floor(Math.random() * 20));
      })
      .catch(() => {
        setQuotes(fallbackQuotes);
        setFilteredQuotes(fallbackQuotes);
        setIndex(Math.floor(Math.random() * 20));
      });
  }, []);

  // Auto-change every 10s
  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex(prev => (prev + 1) % filteredQuotes.length);
        setFade(true);
      }, 300);
    }, 10000); // 10 seconds
    return () => clearInterval(interval);
  }, [filteredQuotes]);

  const toggleDark = () => setDarkMode(prev => !prev);

  const nextQuote = () => {
    setFade(false);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % filteredQuotes.length);
      setFade(true);
    }, 300);
  };
  const prevQuote = () => {
    setFade(false);
    setTimeout(() => {
      setIndex((prev) => (prev - 1 + filteredQuotes.length) % filteredQuotes.length);
      setFade(true);
    }, 300);
  };

  const filterCategory = (cat) => {
    setSelectedCategory(cat);
    const newFiltered = cat === "All" ? quotes : quotes.filter(q => q.category === cat);
    setFilteredQuotes(newFiltered);
    setIndex(0);
  };

  const toggleFavorite = (quote) => {
    const exists = favorites.some(f => f.text === quote.text);
    let updated;
    if (exists) updated = favorites.filter(f => f.text !== quote.text);
    else updated = [...favorites, quote];
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className={`app-bg min-vh-100 d-flex flex-column align-items-center p-3 ${darkMode ? 'dark-mode' : ''}`}>
      {/* Navbar */}
      <Navbar
        categories={categories}
        selected={selectedCategory}
        onSelect={filterCategory}
        darkMode={darkMode}
        toggleDark={toggleDark}
      />

      {/* Quote Card */}
      {filteredQuotes.length > 0 && (
        <QuoteCard
          quote={filteredQuotes[index]}
          fade={fade}
          onNext={nextQuote}
          onPrev={prevQuote}
          toggleFavorite={toggleFavorite}
          favorites={favorites}
        />
      )}

      {/* Footer */}
      <Footer darkMode={darkMode} />
    </div>
  );
}

export default App;
