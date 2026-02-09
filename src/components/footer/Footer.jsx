import { footer } from "./Footer.module.css"
import GithubSVG from "../../assets/github.svg?react"

export default function Footer() {
  return (
    <footer className={footer}>
      <a href="#" target="_blank">
        wrzdx
        {<GithubSVG />}
      </a>
    </footer>
  )
}
