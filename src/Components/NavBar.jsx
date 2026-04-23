import { useState } from 'react';

// Componente principal NavBar
function NavBar({
  colorFondo = "bg-dark",
  colorTema = "dark",
  children
}) {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <nav className={`navbar navbar-expand-lg ${colorFondo}`} data-bs-theme={colorTema}>
      <div className="container-fluid">
        {children}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded={menuAbierto}
          aria-label="Toggle navigation"
          onClick={() => setMenuAbierto(!menuAbierto)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
      </div>
    </nav>
  );
}

// Sub-componente para la marca
function NavBarBrand({ children, href = "#" }) {
  return (
    <a className="navbar-brand" href={href}>
      {children}
    </a>
  );
}

// Sub-componente para el contenedor colapsable
function NavBarCollapse({ children }) {
  return (
    <div className="collapse navbar-collapse" id="navbarContent">
      {children}
    </div>
  );
}

// Sub-componente para la lista de enlaces
function NavBarNav({ children }) {
  return (
    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
      {children}
    </ul>
  );
}

// Sub-componente para elementos de navegación
function NavBarItem({ href = "#", children, active = false }) {
  return (
    <li className="nav-item">
      <a
        className={`nav-link ${active ? 'active' : ''}`}
        aria-current={active ? 'page' : undefined}
        href={href}
      >
        {children}
      </a>
    </li>
  );
}

// Sub-componente para formulario de búsqueda
function NavBarForm({ children }) {
  return (
    <form className="d-flex gap-2" role="search">
      {children}
    </form>
  );
}

// Exportar NavBar con sub-componentes
NavBar.Brand = NavBarBrand;
NavBar.Collapse = NavBarCollapse;
NavBar.Nav = NavBarNav;
NavBar.Item = NavBarItem;
NavBar.Form = NavBarForm;

export default NavBar;