import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

import Layout from "./layout/Layout";
import Herosection from "./components/Herosection";

function App() {
  return (
    <>
      <Layout>
        <Herosection />
      </Layout>
    </>
  );
}

export default App;
