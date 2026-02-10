import styles from "./Cart.module.css"
import Close from "./../../assets/close.svg?react"
import { Link } from "react-router"

function CartItem({ item, cart, setCart }) {
  const increaseCount = () => {
    setCart(
      cart.map((cartItem) =>
        cartItem.id == item.id
          ? { ...item, quantity: item.quantity + 1 }
          : cartItem,
      ),
    )
  }

  const deleteItem = () => {
    setCart(cart.filter((cartItem) => cartItem.id != item.id))
  }

  const decreaseCount = () => {
    if (item.quantity === 1) {
      deleteItem()
    } else {
      setCart(
        cart.map((cartItem) =>
          cartItem.id == item.id
            ? { ...item, quantity: item.quantity - 1 }
            : cartItem,
        ),
      )
    }
  }
  return (
    <div className={styles.item}>
      <Link className={styles.photo} to={`/equipment/${item.slug}`}>
        <img src={item.photo} alt={item.name} />
      </Link>
      <p className={styles.name}>{item.name}</p>
      <p className={styles.price + " number"}>{item.price}$</p>
      <div className={styles.buttons}>
        <div className={styles.count}>
          <button type="button" onClick={decreaseCount}>
            -
          </button>
          <span className="number">{item.quantity}</span>
          <button type="button" onClick={increaseCount}>
            +
          </button>
        </div>
        <button type="button" className={styles.delete} onClick={deleteItem}>
          Delete
        </button>
      </div>
    </div>
  )
}

export default function Cart({ cart, setCart, isCartOpen, setIsCartOpen }) {
  const cost = cart.reduce((acc, cur) => acc + cur.quantity * cur.price, 0)
  const makeOrder = () => {
    setCart([])
    setIsCartOpen(false)
  }
  return (
    <>
      {isCartOpen && (
        <div
          className={styles.backdrop}
          onClick={() => setIsCartOpen(false)}
        ></div>
      )}

      <div className={styles.cart + (isCartOpen ? "" : " " + styles.hidden)}>
        <button
          type="button"
          className={styles.close}
          onClick={() => setIsCartOpen(false)}
        >
          <Close />
        </button>
        <h1>Cart</h1>
        {cart.length > 0 ? (
          <>
            <div className={styles.items}>
              {cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  cart={cart}
                  setCart={setCart}
                />
              ))}
            </div>
            <div className={styles.checkout}>
              <h2 className={styles.info}>
                Total: <span className="number">{cost}$</span>
              </h2>
              <button type="button" onClick={makeOrder}>
                Checkout
              </button>
            </div>
          </>
        ) : (
          <h2 className={styles.empty}> No Items </h2>
        )}
      </div>
    </>
  )
}
