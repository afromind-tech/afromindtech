export default function Navbar({ page, setPage }) {
  const navigation = [
    ["home", "Home"],
    ["portfolio", "Portfolio"],
    ["websites", "Websites"],
    ["saas", "SaaS"],
    ["mobile", "Mobile"],
    ["ml", "ML"],
    ["ai-agents", "AI Agents"],
    ["ecosystem", "Our Ecosystem"],
  ];

  return (
    <nav className="nav">
      <div className="nav-container">
        <button
          className="logo-text"
          onClick={() => setPage("home")}
        >
          Afromind Tech
        </button>

        <div className="nav-links">
          {navigation.map(([id, label]) => (
            <button
              key={id}
              className={`nav-button ${page === id ? "active" : ""}`}
              onClick={() => setPage(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
