import React from "react";
import { useState } from "react";
import infoContext from "./InfoContext";
import logo from "../../assets/imagenes/restaurante-logo.png";
import fotoRestauranteNosotros from "../../assets/imagenes/restaurante-nosotros.jpg";
import fotoAreaTerraza from "../../assets/imagenes/area-terraza.jpg";
import fotoAreaSalon from "../../assets/imagenes/restaurante-salon.jpg";
import fotoRestauranteReserva from "../../assets/imagenes/restaurante-reserva.jpg";

const InfoContextProvider = ({ children }) => {
  const [showReserva, setShowReserva] = useState("");
  const [showSpinner, setShowSpinner] = useState(false);
  const [reservaStage, setReservaStage] = useState("");
  const [datosReserva, setDatosReserva] = useState({
    fecha: "",
    hora: "",
    nombre: "",
    apellido: "",
    cantidad: "",
  });
  const [idiomaSeleccionado, setIdiomaSeleccionado] = useState("ESP");

  const informacion = {
    navbar: [
      {
        titulo: "Nosotros",
        ref: "1",
      },
      {
        titulo: "Areas",
        ref: "2",
      },
      {
        titulo: "Ubicacion",
        ref: "3",
      },
      {
        titulo: "Reserva",
        ref: "4",
      },
    ],
    idioma: ["ESP", "ENG"],
    logo: logo,
    textoHero: "VIVE UNA EXPERIENCIA CULINARIA",
    nosotros: [
      {
        titulo: "Nosotros",
        historia:
          "Fundado en 2006, Cala ofrece una experiencia gastronómica donde el sabor del mar, el arte de la hospitalidad y el sonido de las olas se encuentran. Nuestro restaurante frente al mar en Lima se ha consolidado como un ícono local gracias a su propuesta culinaria y a su vibra única, relajada pero sofisticada.",
        imagen: fotoRestauranteNosotros,
      },
    ],
    areas: [
      {
        imagenTerraza: fotoAreaTerraza,
        imagenSalon: fotoAreaSalon,
        titulo: "CONOCE NUESTROS AMBIENTES",
        salonTexto: "Salón",
        salonInfo:
          "En nuestro salón te sentirás en un ambiente tranquilo, rodeado de decoración cautivante y musica relajante que te hará sentir como en casa",
        salonTerraza:
          "En nuestra terraza sentirás la naturaleza rodeandote, el aire fresco y el sonido de la naturaleza te harán sentir en paz",
        textoBoton: "Ver más",
        terrazaTexto: "Terraza",
      },
    ],
    reserva: [
      {
        fondo: fotoRestauranteReserva,
        titulo: "Inicia tu reserva aquí",
        titulo2: "Ingresar datos de la reserva",
        textoNombre: "Nombre",
        textoApellido: "Apellido",
        textoCantidad: "Cantidad",
        textoEnviar: "Enviar",
        textoInfoReserva: "Informacion de la reserva",
        textoANombre: "A nombre de:",
        textoCantidadPersonas: "Cantidad de personas:",
        textoFecha: "Fecha",
        textoHora: "Hora",
        button: "Reservar",
        textoVolverEmpezar: "Volver a empezar",
      },
    ],
    fechasDisponibles: [
      "LUN 20",
      "MAR 21",
      "MIE 22",
      "JUE 23",
      "VIE 24",
      "SAB 25",
      "DOM 26",
    ],
    horasDisponibles: [
      "12:00",
      "13:00",
      "14:00",
      "15:00",
      "16:00",
      "17:00",
      "18:00",
      "19:00",
      "20:00",
      "21:00",
    ],
    ubicacion: [
      {
        titulo: "ENCUENTRANOS EN",
        direccion: "Calle Cantuarias 270 - Miraflroes",
        url: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3900.8660950834337!2d-77.0270402!3d-12.121313200000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c81a2e6d749b%3A0x7e419cecacc66415!2sC.%20Cantuarias%20270%2C%20Miraflores%2015074!5e0!3m2!1ses!2spe!4v1776647854452!5m2!1ses!2spe",
      },
    ],
  };

  const informacionEnglish = {
    navbar: [
      {
        titulo: "About us",
        ref: "1",
      },
      {
        titulo: "Areas",
        ref: "2",
      },
      {
        titulo: "Location",
        ref: "3",
      },
      {
        titulo: "Reservation",
        ref: "4",
      },
    ],
    idioma: ["ESP", "ENG"],
    logo: logo,
    textoHero: "LIVE A CULINARY EXPERIENCE",
    nosotros: [
      {
        titulo: "About us",
        historia:
          "Founded in 2006, Cala offers a gastronomic experience where the taste of the sea, the art of hospitality, and the sound of the waves converge. Our beachfront restaurant in Lima has become a local icon thanks to its culinary offerings and its unique, relaxed yet sophisticated vibe",
        imagen: fotoRestauranteNosotros,
      },
    ],
    areas: [
      {
        imagenTerraza: fotoAreaTerraza,
        imagenSalon: fotoAreaSalon,
        titulo: "DISCOVER OUR SPACES",
        salonTexto: "Salon",
        terrazaTexto: "Terrace",
        textoBoton: "See more",
        salonInfo:
          "In our lounge you will feel in a tranquil environment, surrounded by captivating decor and relaxing music that will make you feel at home",
        salonTerraza:
          "On our terrace you will feel nature surrounding you, the fresh air and the sound of nature will make you feel at peace.",
      },
    ],
    reserva: [
      {
        fondo: fotoRestauranteReserva,
        titulo: "Start your booking here",
        titulo2: "Enter reservation details",
        textoNombre: "Name",
        textoApellido: "Lastname",
        textoCantidad: "Attendees",
        textoEnviar: "Submit",
        textoInfoReserva: "Reservation information",
        textoANombre: "On behalf of:",
        textoCantidadPersonas: "Number of people:",
        textoFecha: "Date:",
        textoHora: "Time:",
        button: "Book",
        textoVolverEmpezar: "Start over",
      },
    ],
    fechasDisponibles: [
      "MON 20",
      "TUE 21",
      "WED 22",
      "THR 23",
      "FRI 24",
      "SAT 25",
      "SUN 26",
    ],
    horasDisponibles: [
      "12:00",
      "13:00",
      "14:00",
      "15:00",
      "16:00",
      "17:00",
      "18:00",
      "19:00",
      "20:00",
      "21:00",
    ],
    ubicacion: [
      {
        titulo: "FIND US ON",
        direccion: "Calle Cantuarias 270 - Miraflroes",
        url: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3900.8660950834337!2d-77.0270402!3d-12.121313200000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c81a2e6d749b%3A0x7e419cecacc66415!2sC.%20Cantuarias%20270%2C%20Miraflores%2015074!5e0!3m2!1ses!2spe!4v1776647854452!5m2!1ses!2spe",
      },
    ],
  };

  const areaReservaFuncion = (info) => {
    setShowReserva(info);
  };

  const funcionProcesoReserva = (estadoProceso) => {
    if (estadoProceso === "1") {
      setReservaStage("seleccionarAmbiente");
      setShowSpinner(true);
      setTimeout(() => {
        setShowSpinner(false);
      }, 1000);
    } /* else if (estadoProceso === "2") {
      setShowSpinner(false);
      setReservaStage("seleccionarAmbiente2");
    } */
  };

  const getUserDataName = (event) => {
    const { name, value } = event.target;
    const sanitizedValue = value
      .replace(/[0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/g, "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    setDatosReserva({ ...datosReserva, [name]: sanitizedValue });
  };
  const getUserDataApellido = (event) => {
    const { name, value } = event.target;
    const sanitizedValue = value
      .replace(/[0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/g, "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    setDatosReserva({ ...datosReserva, [name]: sanitizedValue });
  };
  const getUserDataCantidad = (event) => {
    const { name, value } = event.target;

    setDatosReserva({
      ...datosReserva,
      [name]: Number(value),
    });
  };

  const scrollToSection = (refIndex) => {
    const element = document.getElementById(`sectionRef${refIndex}`);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };
  const seleccionarIdiomaFuncion = (idioma) => {
    setIdiomaSeleccionado(idioma);
  };

  //const [idiomaAMostrar, setIdiomaAMostrar] = useState(informacion);

  const idiomaAMostrar =
    idiomaSeleccionado === "ENG" ? informacionEnglish : informacion;

  const values = {
    informacion,
    showReserva,
    setShowReserva,
    areaReservaFuncion,
    showSpinner,
    setShowSpinner,
    funcionProcesoReserva,
    reservaStage,
    setReservaStage,
    datosReserva,
    setDatosReserva,
    getUserDataName,
    getUserDataApellido,
    getUserDataCantidad,
    scrollToSection,
    idiomaSeleccionado,
    setIdiomaSeleccionado,
    seleccionarIdiomaFuncion,
    informacionEnglish,
    idiomaAMostrar,
    //setIdiomaAMostrar,
  };

  return <infoContext.Provider value={values}>{children}</infoContext.Provider>;
};

export default InfoContextProvider;
