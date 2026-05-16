import React, { useState, useRef, useEffect } from "react";
import { useContext } from "react";
import infoContext from "../context/InfoContext";
import Ambientes from "./Ambientes";
import SpinnerComponent from "../spinner/SpinnerComponent";

const Home = () => {
  const {
    informacion,
    informacionEnglish,
    showSpinner,
    setShowSpinner,
    reservaStage,
    setReservaStage,
    funcionProcesoReserva,
    idiomaSeleccionado,
    idiomaAMostrar,
    setIdiomaAMostrar,
  } = useContext(infoContext);

  /* useEffect(() => {
    if (idiomaSeleccionado === "ENG") {
      setIdiomaAMostrar(informacionEnglish);
    } else {
      setIdiomaAMostrar(informacion);
    }
  }, [idiomaSeleccionado, informacion, informacionEnglish]); */
  /* const idiomaAMostrar =
    idiomaSeleccionado === "ENG" ? informacionEnglish : informacion; */

  return (
    <>
      <section className="hero">
        <div className="hero-texto">
          <h1>{idiomaAMostrar.textoHero}</h1>
        </div>
      </section>
      <section id="sectionRef1" className="nosotros">
        <div className="nosotros-texto">
          <h2>{idiomaAMostrar.nosotros[0].titulo}</h2>
          <p>{idiomaAMostrar.nosotros[0].historia}</p>
        </div>
        <div className="nosotros-imagen">
          <img
            src={idiomaAMostrar.nosotros[0].imagen}
            alt="imagen-restaurante"
          />
        </div>
      </section>
      <section id="sectionRef2" className="areas-restaurante">
        <Ambientes uso="ambientes" />
      </section>
      <section id="sectionRef3" className="ubicacion">
        <div className="ubicacion-texto">
          <h2>{idiomaAMostrar.ubicacion[0].titulo}</h2>
          <p>{idiomaAMostrar.ubicacion[0].direccion}</p>
        </div>

        <iframe
          src={idiomaAMostrar.ubicacion[0].url}
          style={{ border: "1px, solid, black", width: "80%", height: "200px" }}
          allowFullScreen
          loading="lazy"
        ></iframe>
      </section>
      <section
        id="sectionRef4"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)),url(${idiomaAMostrar.reserva[0].fondo})`,
        }}
        className="reserva"
      >
        {!showSpinner ? (
          <>
            {reservaStage === "" ? (
              <div className="reserva-inicio">
                <p>{idiomaAMostrar.reserva[0].titulo}</p>
                <button
                  className="botones"
                  onClick={() => funcionProcesoReserva("1")}
                >
                  {idiomaAMostrar.reserva[0].button}
                </button>
              </div>
            ) : reservaStage === "seleccionarAmbiente" ? (
              <section className="areas-restaurante area-reserva animate__animated animate__fadeIn">
                <Ambientes uso="reserva" />
              </section>
            ) : null}
          </>
        ) : (
          <SpinnerComponent />
        )}
      </section>
    </>
  );
};

export default Home;
