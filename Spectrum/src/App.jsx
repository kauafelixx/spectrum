import FundoDesk from "../public/midia/video-background-comp.mp4";
import FundoCel from "../public/midia/video-background-cel.mp4";
import "./App.css";
import "./assets/styles/Alert.css"
import "./assets/styles/Nav.css"
import "./assets/styles/Banner.css"
import "./assets/styles/NavDesktop.css"
import "./assets/styles/Cards.css"
import imageLogo from "./assets/img/logo.png";
import BottomNav from "./components/BottomNav";
import Banner from "./components/Banner";
import Alert from "./components/Alert";
import BottomNavDesk from "./components/BottomNavDesk"
import Categorias from "./components/Categorias"; 

function App() {


  return (
    <div className="App">
      <div className="background">
        <video
          src={FundoDesk}
          id="video-background-desktop"
          autoPlay
          loop
          muted
        />
        <video
          src={FundoCel}
          id="video-background-mobile"
          autoPlay
          loop
          muted
        />
      </div>

      <Alert />

      <div className="header-cel">
        <img src={imageLogo} alt="Logo" />
        <BottomNav />
      </div>

         <div className="header-desk">
        <img src={imageLogo} alt="Logo" />
        <BottomNavDesk />
      </div>

      <Banner />

      <Categorias />
       
    </div>
  );
}

export default App;
