const Navbar = () => {
  return (
    <nav className="navbar">
      <a className="navbar-brand" href="/">
        {/* Logo mark */}
        <div className="navbar-logo-mark">
          <svg viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        </div>
        <span className="navbar-name">Dream Frame</span>
      </a>
      <span className="navbar-tagline">AI Image Generator</span>
    </nav>
  );
};

export default Navbar;
