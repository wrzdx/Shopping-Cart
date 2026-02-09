export default function Item({ name, price, photo }) {
  return (
    <main>
      <h1>{name}</h1>
      <img src={photo} alt={name} />
      <p>{price}$</p>
    </main>
  )
}