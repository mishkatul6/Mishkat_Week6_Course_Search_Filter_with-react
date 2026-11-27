function Header() {
  return (
    <header className="site-header py-4">
      <div className="container">
        <div className="d-flex align-items-center justify-content-center gap-3 gap-md-4">
          <img src="/assets/logo.png" alt="YSSE Logo" className="site-logo" />
          <div className="header-divider"></div>
          <h1 className="site-title fw-bold mb-0">YSSE Course Section</h1>
        </div>
      </div>
    </header>
  );
}

export default Header;
