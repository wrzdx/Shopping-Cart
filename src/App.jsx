import "./css/App.css"
import Header from "./components/header/Header"
import Footer from "./components/footer/Footer"
import { Outlet } from "react-router"
import { items } from "./data"

function App() {
  return (
    <>
      <Header />
      <Outlet context={items}/>
      <Footer />
    </>
  )
}

export default App
