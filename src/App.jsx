import "./css/App.css"
import Header from "./components/header/Header"
import Footer from "./components/footer/Footer"
import { Outlet } from "react-router"
import { items } from "./data"
import { useState } from "react"

function App() {
  const [cart, setCart] = useState([])
  return (
    <>
      <Header />
      <Outlet context={{items, cart, setCart}}/>
      <Footer />
    </>
  )
}

export default App
