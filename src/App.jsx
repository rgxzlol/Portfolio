import AboutMe from './AboutMe/AboutMe'
import './css/main.css'
import Footer from './Footer/Footer'
import Me from './Me/Me'
import Navbar from './Navbar/Navbar'
import Works from './Works/Works'
import './Adaptive/adaptive.css'
import "./utils/i18n";

const App = () => {
  return (
    <div>
      <Navbar/>
      <AboutMe/>
      <Me/>
      <Works/>
      <Footer/> 
    </div>
  )
}

export default App