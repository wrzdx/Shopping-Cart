import { useOutletContext, Link } from "react-router"
import styles from "./Equipment.module.css"

function Item({ name, price, photo, page }) {
  return (
    <Link className={styles.item} to={`/equipment/${page}`}>
      <div className={styles.photo}>
        <img src={photo} alt={name} />
      </div>
      <div className={styles.info}>
        <p className={styles.name}>{name}</p>
        <p className={styles.price}>{price}$</p>
      </div>
    </Link>
  )
}

export default function Equipment() {
  const items = useOutletContext()
  return (
    <main className={styles.container}>
      <h1>Prime Equipment Series</h1>
      <div className={styles.items}>
        {items.map((item) => (
          <Item key={item.id} {...item} />
        ))}
      </div>
    </main>
  )
}
