import React, { useState } from "react";
import { useContext } from "react";
import infoContext from "../context/InfoContext";
import SistemaReserva from "../sistemaReserva/SistemaReserva";

const Ambientes = ({ uso }) => {
  const {
    informacion,
    areaReservaFuncion,
    showReserva,
    setShowReserva,
    idiomaAMostrar,
  } = useContext(infoContext);
  const [infoMostrar, setInfoMostrar] = useState("");
  const [showInfoTerraza, setShowInfoTerraza] = useState(false);
  const [showInfoSalon, setShowInfoSalon] = useState(false);
  /*  const [showReserva, setShowReserva] = useState("");

  const areaReservaFuncion = (info) => {
    setShowReserva(info);
  }; */

  const funcionMostrarInfo = (area) => {
    if (area === "salon") {
      setShowInfoSalon(true);
      setShowInfoTerraza(false);
    } else {
      setShowInfoSalon(false);
      setShowInfoTerraza(true);
    }
  };
  return (
    <>
      {uso === "ambientes" ? (
        <>
          <h2>{idiomaAMostrar.areas[0].titulo}</h2>
          <div className="areas-ambientes">
            <div
              style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),url(${informacion.areas[0].imagenSalon})`,
              }}
              className="areas-salon areas-cards"
            >
              <div className="card-texto">
                <h3>{idiomaAMostrar.areas[0].salonTexto}</h3>
                {!showInfoSalon ? (
                  <button
                    onClick={() => funcionMostrarInfo("salon")}
                    className="botones"
                  >
                    {idiomaAMostrar.areas[0].textoBoton}
                  </button>
                ) : (
                  <div>
                    <p>{idiomaAMostrar.areas[0].salonInfo}</p>
                  </div>
                )}
              </div>
            </div>
            <div
              style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${informacion.areas[0].imagenTerraza})`,
              }}
              className="areas-terraza areas-cards"
            >
              <div className="card-texto">
                <h3>{idiomaAMostrar.areas[0].terrazaTexto}</h3>
                {!showInfoTerraza ? (
                  <button
                    onClick={() => funcionMostrarInfo("terraza")}
                    className="botones"
                  >
                    {idiomaAMostrar.areas[0].textoBoton}
                  </button>
                ) : (
                  <div>
                    <p>{idiomaAMostrar.areas[0].salonTerraza}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="areas-ambientes">
            {showReserva === "terraza" ? (
              <SistemaReserva />
            ) : (
              <div
                onClick={() => areaReservaFuncion("salon")}
                style={{
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),url(${informacion.areas[0].imagenSalon})`,
                }}
                className="areas-salon areas-cards card-reserva"
              >
                <div className="card-texto">
                  <h3>{idiomaAMostrar.areas[0].salonTexto}</h3>
                </div>
              </div>
            )}

            {showReserva === "salon" ? (
              <SistemaReserva />
            ) : (
              <div
                onClick={() => areaReservaFuncion("terraza")}
                style={{
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${informacion.areas[0].imagenTerraza})`,
                }}
                className="areas-terraza areas-cards card-reserva"
              >
                <div className="card-texto">
                  <h3>{idiomaAMostrar.areas[0].terrazaTexto}</h3>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
};

export default Ambientes;
