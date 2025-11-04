import About from "./components/About"
import Car from "./components/Car"
import Employers from "./components/Employers"
import Home from "./components/Home"
import Navbar from "./components/Navbar"
import OurCoaches from "./components/OurCoaches"
import Profile from "./components/Profile"
import Projects from "./components/Projects"
import SchoolInfo from "./components/SchoolInfo"
import Unserinfo from "./components/Userinfo"


function App() {
  const userData = {name: "Richard", age: 55}
  const carInfo ={name: "BMW", year: 2024, number: "kcd321"}

  return (
    <>
    <Navbar />
    <Home />
    <About />
    <Projects />
    <OurCoaches />
    <Unserinfo name="Levi" age={100} address="here" />
    <SchoolInfo location="Nairobi" motto="Knowlegde is power" box={2816} />
    <Employers firstName="Gatluak" lastNmae="Gatwech" contact={123567-8901} />
    <Profile user={userData} />
    <Car mycar={carInfo}/>
    </>
  )
}

export default App
