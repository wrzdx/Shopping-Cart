import { home, highlight, cite, decor, badges } from "./Home.module.css"
import Decor from "../../assets/decor.svg?react"
import Forge from "../../assets/forge.svg"
import Gears from "../../assets/gears.svg"

export default function Home() {
  return (
    <main className={home}>
      <section className="hero">
        <div className={decor}>
          <Decor />
        </div>
        <p className={cite}>
          Inspired by humanity’s fight for{" "}
          <span className={highlight}>freedom</span>
        </p>
        <div className={badges}>
          <div className="badge">
            <img src={Forge} alt="forge" />
            <h3>Build To Last</h3>
            <p>Engineered for durability under extreme conditions.</p>
          </div>
          <div className="badge">
            <img src={Gears} alt="gears" />
            <h3>Precision Crafted</h3>
            <p>Every detail matters when seconds decide.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
