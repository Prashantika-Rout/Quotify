export default function QuoteCard({ quote, fade, onNext, onPrev, toggleFavorite, favorites }) {
  const text = quote.text;
  const author = quote.author || "Unknown";
  const shareText = `${text} — ${author}`;
  const isFav = favorites.some(f => f.text === quote.text);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareText);
    alert("Quote copied!");
  };

  return (
    <div className={`card shadow-lg p-4 text-center mx-auto quote-card ${fade ? "fade-in" : "fade-out"}`}>
      <p className="quote-text">“{text}”</p>
      <p className="quote-author">— {author}</p>

      <div className="d-flex justify-content-center gap-2 mt-3 flex-wrap">
        <button className="btn btn-secondary" onClick={onPrev}>Previous</button>
        <button className="btn btn-primary" onClick={onNext}>Next</button>
        <button className={`btn ${isFav ? 'btn-danger' : 'btn-outline-danger'}`} onClick={() => toggleFavorite(quote)}>
          {isFav ? '♥' : '♡'} Favorite
        </button>
        <button className="btn btn-success" onClick={copyToClipboard}>Copy</button>
      </div>

      <div className="d-flex justify-content-center gap-2 mt-3 flex-wrap">
        <a className="btn btn-success" href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank">WhatsApp</a>
        <a className="btn btn-danger" href={`https://www.instagram.com/`} target="_blank">Instagram</a>
      </div>
    </div>
  );
}
