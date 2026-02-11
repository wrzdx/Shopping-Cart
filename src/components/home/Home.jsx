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
import Decor from "../../assets/decor.svg"
import DecorSmall from "../../assets/decorSmall.svg"
import Forge from "../../assets/forge.svg"
import Gears from "../../assets/gears.svg"
import Preview from "../../assets/preview.svg"
import PreviewSmall from "../../assets/previewSmall.svg"
import Sword from "../../assets/sword.svg"
import Upm from "../../assets/upm.svg"
import Core from "../../assets/core.svg"
import { Link } from "react-router"

export default function Home() {
  return (
    <main className={home}>
      <section className="hero">
        <div className={decor}>
          <picture>
            <source
              media="(width < 800px)"
              srcset={DecorSmall}
            />
            <source media="(width >= 800px)" srcset={Decor} />
            <img
              src={DecorSmall}
              alt="Decor"
            />
          </picture>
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
        <picture>
            <source
              media="(width < 800px)"
              srcset={PreviewSmall}
            />
            <source media="(width >= 800px)" srcset={Preview} />
            <img
              src={PreviewSmall}
              alt="preview"
            />
          </picture>
        <Link className={sword} to="/equipment/sword">
          <img src={Sword} alt="sword" className={item} />
        </Link>
        <Link className={core} to="/equipment/core">
          <img src={Core} alt="core" className={item} />
        </Link>
        <Link className={upm} to="/equipment/sheath&gas cylinder">
          <img src={Upm} alt="upm" className={item} />
        </Link>
      </section>
    </main>
  )
}
