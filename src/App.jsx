import Gallery from "./Gallery/Gallery";
import Contact from "./Contact/Contact";
import Footer from "./Footer/Footer";
import HomePage from "./content/HomePage";
import Features from "./Features/Features";
import Teachers from "./Teachers/Techers";
import Price from "./Price/Price";
import Welcome from "./States/Welcome";
import Opinins from "./Opinions/Opinins";
import Header1 from "./Header1/Header1";
import Header2 from "./Header2/Headeer2";
import Header from "./Header/Header";
import Events from "./Events/Events";
import { OpenContext } from "./Contexts/OpenContext";
import { useState } from "react";
function App() {
  const [Open, SetOpen] = useState(false);
  return (
    <>
      <OpenContext.Provider value={{ Open, SetOpen }}>
        <Header></Header>
        <HomePage></HomePage>
        <Features></Features>
        <Welcome></Welcome>
        <Gallery></Gallery>
        <Teachers></Teachers>
        <Opinins></Opinins>
        <Price></Price>
        <Events></Events>
        <Contact></Contact>
        <Footer></Footer>
      </OpenContext.Provider>
    </>
  );
}

export default App;
