import { Link, NavLink } from "react-router"
import {header} from "./Header.module.css"
import Logo from "./../../assets/logo.png"
import CartIcon from "./../../assets/cart.svg?react"

export default function Header({cart, isCartOpen, setIsCartOpen}) {
  return (
    <header className={header}>
      <Link to="/" className="logo">
        <img src={Logo} alt="logo" />
      </Link>

      <nav>
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Home
        </NavLink>
        <NavLink
          to="/equipment"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Equipment
        </NavLink>
        <NavLink
          to="/about-us"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          About Us
        </NavLink>
      </nav>

      <button type="button" onClick={() => setIsCartOpen(!isCartOpen)}>
        <CartIcon />
        {cart.length > 0 && <span className="number">{cart.length}</span>}
      </button>
    </header>
  )
}
