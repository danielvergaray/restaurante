import React, { use, useContext, useEffect, useState } from "react";
import infoContext from "../context/InfoContext";

const SistemaReserva = () => {
  const {
    informacion,
    setShowReserva,
    setReservaStage,
    funcionProcesoReserva,
    setDatosReserva,
    datosReserva,
    getUserDataName,
    getUserDataApellido,
    getUserDataCantidad,
    idiomaAMostrar,
  } = useContext(infoContext);
  //const [optionSelected, setOptionSelected] = useState(null);
  const [fechaSeleccionada, setFechaSeleccionada] = useState("");
  const [horaSeleccionada, setHoraSeleccionada] = useState("");
  const [showButton, setShowButton] = useState(false);
  const [showInfoReserva, setShowInfoReserva] = useState(false);

  useEffect(() => {
    if (
      datosReserva.nombre.length > 2 &&
      datosReserva.apellido.length > 2 &&
      datosReserva.cantidad > 0 &&
      datosReserva.cantidad < 8
    ) {
      setShowButton(true);
    } else {
      setShowButton(false);
    }
  }, [datosReserva]);

  const reiniciarReserva = () => {
    setShowReserva("");
    setFechaSeleccionada("");
    setHoraSeleccionada("");
    funcionProcesoReserva("1");
    setReservaStage("");
  };
  const seleccionarFechaFuncion = (fecha) => {
    if (fechaSeleccionada !== fecha) {
      setFechaSeleccionada(fecha);
      setHoraSeleccionada("");
      setShowInfoReserva(false);

      setDatosReserva({
        nombre: "",
        apellido: "",
        cantidad: 0,
        fecha: fecha,
        hora: "",
      });
    }
  };
  const seleccionarHoraFuncion = (hora) => {
    setHoraSeleccionada(hora);
    setDatosReserva((prev) => ({
      ...prev,
      hora: hora,
    }));
  };

  return (
    <div className="sistemaReservas">
      {/* <p>Fechas disponibles</p> */}
      <div className="sistemaReservas-fechas">
        {idiomaAMostrar.fechasDisponibles.map((fecha, index) => (
          <p
            onClick={() => seleccionarFechaFuncion(fecha)}
            key={index}
            className={fechaSeleccionada === fecha ? "opcionActiva" : ""}
          >
            {fecha}
          </p>
        ))}
      </div>
      <div className="sistemaReservas-fechas horas">
        {fechaSeleccionada ? (
          <>
            {idiomaAMostrar.horasDisponibles.map((hora, index) => (
              <p
                onClick={() => seleccionarHoraFuncion(hora)}
                key={index}
                className={horaSeleccionada === hora ? "opcionActiva" : ""}
              >
                {hora}
              </p>
            ))}
          </>
        ) : null}
      </div>
      <div className="sistemaReservas-datosContainer">
        <div className="sistemaReservas-datos">
          {horaSeleccionada ? (
            <>
              <h3>{idiomaAMostrar.reserva[0].titulo2}</h3>
              <form action="">
                <label htmlFor="nombre">
                  {idiomaAMostrar.reserva[0].textoNombre}
                </label>
                <input
                  type="text"
                  name="nombre"
                  pattern="^[a-zA-Z ]*$" // Acepta solo letras (mayúsculas y minúsculas) y espacios
                  title="Solo se permiten letras (mayúsculas y minúsculas) y espacios"
                  placeholder=""
                  onChange={getUserDataName}
                  required
                />
              </form>
              <form action="">
                <label htmlFor="apellido">
                  {idiomaAMostrar.reserva[0].textoApellido}
                </label>
                <input
                  type="text"
                  name="apellido"
                  pattern="^[a-zA-Z ]*$" // Acepta solo letras (mayúsculas y minúsculas) y espacios
                  title="Solo se permiten letras (mayúsculas y minúsculas) y espacios"
                  placeholder=""
                  onChange={getUserDataApellido}
                  required
                />
              </form>
              <form action="">
                <label htmlFor="cantidad">
                  {idiomaAMostrar.reserva[0].textoCantidad}
                </label>
                <input
                  type="number"
                  name="cantidad"
                  onChange={getUserDataCantidad}
                  required
                />
              </form>
              {showButton ? (
                <button
                  onClick={() => setShowInfoReserva(true)}
                  className="botones"
                >
                  {idiomaAMostrar.reserva[0].textoEnviar}
                </button>
              ) : null}
            </>
          ) : null}
        </div>
        <div className="sistemaReservas-citaReservada">
          {showInfoReserva ? (
            <>
              <h3>{idiomaAMostrar.reserva[0].textoInfoReserva}</h3>
              <p>
                {idiomaAMostrar.reserva[0].textoANombre} {datosReserva.nombre}
                {datosReserva.apellido}
              </p>
              <p>
                {idiomaAMostrar.reserva[0].textoCantidadPersonas}{" "}
                {datosReserva.cantidad}
              </p>
              <p>
                {idiomaAMostrar.reserva[0].textoFecha} {datosReserva.fecha}
              </p>
              <p>
                {idiomaAMostrar.reserva[0].textoHora} {datosReserva.hora}
              </p>
            </>
          ) : null}
        </div>
      </div>

      <button onClick={reiniciarReserva} className="botones">
        {idiomaAMostrar.reserva[0].textoVolverEmpezar}
      </button>
    </div>
  );
};

export default SistemaReserva;
