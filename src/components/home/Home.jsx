import {
  home,
  highlight,
  cite,
  decor,
  badges,
  preview,
  sword,
  upm,
  core,
  item,
} from "./Home.module.css"
import Decor from "../../assets/decor.svg?react"
import Forge from "../../assets/forge.svg"
import Gears from "../../assets/gears.svg"
import Preview from "../../assets/preview.svg"
import Sword from "../../assets/sword.svg"
import Upm from "../../assets/upm.svg"
import Core from "../../assets/core.svg"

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
      <section className={preview}>
        <h1>Equipment</h1>
        <img src={Preview} alt="human" />
        <div className={sword}>
          <img src={Sword} alt="sword" className={item} />
        </div>
        <div className={core}>
          <img src={Core} alt="core" className={item} />
        </div>
        <div className={upm}>
          <img src={Upm} alt="upm" className={item} />
        </div>
      </section>
    </main>
  )
}
