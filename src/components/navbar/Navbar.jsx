import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import infoContext from "../context/InfoContext";

const Navbar = () => {
  const {
    informacion,
    scrollToSection,
    idiomaSeleccionado,
    setIdiomaSeleccionado,
    seleccionarIdiomaFuncion,
    idiomaAMostrar,
  } = useContext(infoContext);

  return (
    <div className="navbar-container">
      <div className="logo-restaurante">
        <img src={idiomaAMostrar.logo} alt="" />
      </div>

      <div className="navbar-menu">
        {idiomaAMostrar.navbar.map((opcion, index) => (
          <NavLink onClick={() => scrollToSection(`${opcion.ref}`)} key={index}>
            {opcion.titulo}
          </NavLink>
        ))}
      </div>

      <div className="navbar-idioma">
        {idiomaAMostrar.idioma.map((idioma, index) => (
          <p
            key={index}
            className={idiomaSeleccionado === idioma ? "opcionActiva" : ""}
            onClick={() => seleccionarIdiomaFuncion(idioma)}
          >
            {idioma}
          </p>
        ))}
      </div>
    </div>
  );
};

export default Navbar;
