const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p className="footer-brand">Dream Frame</p>
      <p className="footer-copy">
        © {year} Dream Frame
        <span className="footer-dot" />
        Powered by Cloudflare Workers AI
        <span className="footer-dot" />
        Built with MERN Stack
      </p>
    </footer>
  );
};

export default Footer;
