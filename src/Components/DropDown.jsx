import { useState } from 'react';

// Componente principal Dropdown
function Dropdown({
  direction = "down", // down, up, start, end
  centered = false,
  children
}) {
  const directionClass = {
    down: "",
    up: "dropup",
    start: "dropstart",
    end: "dropend"
  }[direction];

  const centerClass = centered 
    ? (direction === "up" ? "dropup-center" : "dropdown-center") 
    : "";

  return (
    <div className={`btn-group ${directionClass} ${centerClass}`}>
      {children}
    </div>
  );
}

// Sub-componente para el botón toggle
function DropdownToggle({
  variant = "secondary",
  size = "",
  split = false,
  children,
  className = "",
  ...props
}) {
  const sizeClass = size ? `btn-${size}` : "";
  const splitClass = split ? "dropdown-toggle-split" : "";

  return (
    <button
      type="button"
      className={`btn btn-${variant} dropdown-toggle ${splitClass} ${sizeClass} ${className}`}
      data-bs-toggle="dropdown"
      aria-expanded="false"
      {...props}
    >
      {split ? <span className="visually-hidden">Toggle Dropdown</span> : children}
    </button>
  );
}

// Sub-componente para el menú
function DropdownMenu({
  dark = false,
  end = false,
  responsiveEnd = false, // lg-end, md-end, etc.
  children,
  ...props
}) {
  const darkClass = dark ? "dropdown-menu-dark" : "";
  const endClass = end ? "dropdown-menu-end" : "";
  const responsiveClass = responsiveEnd ? `dropdown-menu-${responsiveEnd}-end` : "";

  return (
    <ul
      className={`dropdown-menu ${darkClass} ${endClass} ${responsiveClass}`}
      {...props}
    >
      {children}
    </ul>
  );
}

// Sub-componente para items del dropdown
function DropdownItem({
  href = "#",
  active = false,
  disabled = false,
  children,
  onClick,
  as = "a",
  ...props
}) {
  const activeClass = active ? "active" : "";
  const disabledClass = disabled ? "disabled" : "";
  const Component = as;

  const itemProps = {
    className: `dropdown-item ${activeClass} ${disabledClass}`,
    ...props
  };

  if (as === "a") {
    itemProps.href = href;
    itemProps["aria-current"] = active ? "true" : undefined;
    itemProps["aria-disabled"] = disabled;
  } else if (as === "button") {
    itemProps.type = "button";
  }

  return (
    <li>
      <Component {...itemProps} onClick={onClick}>
        {children}
      </Component>
    </li>
  );
}

// Sub-componente para texto no-interactivo
function DropdownItemText({ children }) {
  return (
    <li>
      <span className="dropdown-item-text">{children}</span>
    </li>
  );
}

// Sub-componente para headers
function DropdownHeader({ children }) {
  return (
    <li>
      <h6 className="dropdown-header">{children}</h6>
    </li>
  );
}

// Sub-componente para dividers
function DropdownDivider() {
  return (
    <li>
      <hr className="dropdown-divider" />
    </li>
  );
}

// Sub-componente para formularios
function DropdownForm({ children, ...props }) {
  return (
    <form className="px-4 py-3" {...props}>
      {children}
    </form>
  );
}

// Sub-componente para botón dividido
function DropdownToggleSplit({
  variant = "secondary",
  size = "",
  children,
  ...props
}) {
  const sizeClass = size ? `btn-${size}` : "";

  return (
    <button
      type="button"
      className={`btn btn-${variant} dropdown-toggle dropdown-toggle-split ${sizeClass}`}
      data-bs-toggle="dropdown"
      aria-expanded="false"
      {...props}
    >
      <span className="visually-hidden">Toggle Dropdown</span>
    </button>
  );
}

// Sub-componente para botón de acción en split dropdown
function DropdownAction({
  variant = "secondary",
  size = "",
  children,
  onClick,
  ...props
}) {
  const sizeClass = size ? `btn-${size}` : "";

  return (
    <button
      type="button"
      className={`btn btn-${variant} ${sizeClass}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}

// Exportar Dropdown con sub-componentes
Dropdown.Toggle = DropdownToggle;
Dropdown.Menu = DropdownMenu;
Dropdown.Item = DropdownItem;
Dropdown.ItemText = DropdownItemText;
Dropdown.Header = DropdownHeader;
Dropdown.Divider = DropdownDivider;
Dropdown.Form = DropdownForm;
Dropdown.ToggleSplit = DropdownToggleSplit;
Dropdown.Action = DropdownAction;

export default Dropdown;
