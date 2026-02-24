import "./Header.css";

function Header({
  className = "",
  logoText = "MinhaMarca",
  logoHref = "#",
  navItems = ["Início", "Recursos", "Preços", "Contato"],
  ctaLabel = "Começar",
  onCtaClick,
}) {
  return (
    <header className={`header ${className}`.trim()} role="banner">
      <a className="header__brand" href={logoHref}>
        <span className="header__logo" aria-hidden="true">
          S
        </span>
        <span className="header__logo-text">{logoText}</span>
      </a>

      <nav className="header__nav" aria-label="Navegação principal">
        {navItems.map((item) => {
          const label = typeof item === "string" ? item : item.label;
          const href = typeof item === "string" ? "#" : item.href;

          return (
            <a key={label} href={href} className="header__link">
              {label}
            </a>
          );
        })}
      </nav>

      <div className="header__actions">
        {ctaLabel ? (
          <button className="header__cta" type="button" onClick={onCtaClick}>
            {ctaLabel}
          </button>
        ) : null}
      </div>
    </header>
  );
}

export default Header;
