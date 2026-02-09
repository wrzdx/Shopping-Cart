import { useOutletContext, useParams } from "react-router"
import styles from "./Item.module.css"

export default function Item() {
  const { items } = useOutletContext()
  const params = useParams()
  const item = items.find((item) => item.slug === params.item)
  if (!item) {
    return (
      <main className={styles.unfound}>
        <h1>
          Item <span>{params.item}</span> not found
        </h1>
      </main>
    )
  }
  return (
    <main className={styles.container}>
      <h1>{item.name}</h1>
      <div className={styles.item}>
        <div className={styles.photo}>
          <img src={item.photo} alt={item.name} />
        </div>
        <p className={styles.info}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum
          nec risus luctus, mattis dui quis, luctus arcu. Praesent at tellus
          ante. Praesent aliquet blandit justo sed molestie. Duis vel facilisis
          velit. Vestibulum convallis sed elit sed tristique. Proin ut risus
          tellus. Ut at diam vel nisl volutpat maximus. Suspendisse mollis
          bibendum condimentum. Praesent imperdiet a erat a finibus. Integer
          quis odio sed libero rutrum porta eget quis ante. Morbi ut aliquet
          nibh, at tincidunt sem. Mauris tellus mi, suscipit sit.
        </p>
        <div className={styles.purchase}>
          <p className={styles.price + " number"}>{item.price}$</p>
          <button type="button" className={styles.add}>
            Add to Cart
          </button>
        </div>
      </div>
    </main>
  )
}
