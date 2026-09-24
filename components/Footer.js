export default function Footer() {
  return (
    <footer className="pg-footer">
      <div className="pg-container pg-footer-inner">
        <span>© {new Date().getFullYear()} PomeGaurd — AI Pomegranate Disease Detection</span>
        <div className="pg-footer-links">
          <a href="/about">About</a>
          <a href="/detect">Detect Disease</a>
          <a href="/dashboard">Dashboard</a>
        </div>
      </div>
    </footer>
  );
}
