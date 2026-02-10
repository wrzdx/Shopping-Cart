import "./css/App.css"
import Header from "./components/header/Header"
import Footer from "./components/footer/Footer"
import Cart from "./components/cart/Cart"
import { Outlet } from "react-router"
import { items } from "./data"
import { useState } from "react"

function App() {
  const [cart, setCart] = useState([
    {
      ...items[0],
      quantity: 1,
    },
    {
      ...items[1],
      quantity: 1,
    },
  ])
  const [isCartOpen, setIsCartOpen] = useState(false)
  return (
    <>
      <Cart cart={cart} setCart={setCart} isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
      <Header
        cart={cart}
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
      />
      <Outlet context={{ items, cart, setCart }} />
      <Footer />
    </>
  )
}

export default App
