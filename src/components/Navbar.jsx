export default function Navbar({ categories, selected, onSelect, darkMode, toggleDark }) {
  return (
    <nav className={`navbar navbar-expand-lg ${darkMode ? 'navbar-dark bg-dark' : 'navbar-light'} mb-4 w-100 py-3`} 
         style={{background: darkMode ? '#2c3e50' : 'linear-gradient(90deg, #1d2671, #c33764)'}}>
      <div className="container-fluid d-flex flex-wrap align-items-center justify-content-between">

        <span className="navbar-brand fw-bold fs-3 text-white">Quotify ✨</span>

        <div className="d-flex flex-wrap gap-2 mb-2 mb-lg-0">
          {categories.map(cat => (
            <button
              key={cat}
              className={`btn btn-sm ${selected === cat ? 'btn-primary' : 'btn-outline-light'}`}
              onClick={() => onSelect(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <button className={`btn btn-sm ${darkMode ? 'btn-light' : 'btn-warning'}`} onClick={toggleDark}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

      </div>
    </nav>
  );
}
