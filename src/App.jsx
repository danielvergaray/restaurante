import { useState } from "react";
import { Outlet } from "react-router-dom";
import InfoContextProvider from "./components/context/InfoContextProvider";
import Navbar from "./components/navbar/Navbar";
import "animate.css";
import "./App.scss";

function App() {
  return (
    <InfoContextProvider>
      <Navbar />
      <Outlet />
    </InfoContextProvider>
  );
}

export default App;
