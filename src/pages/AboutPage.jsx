import "./../assets/styles.css"
import Menu from "../components/Menu"
import Footer from "../components/Footer"
import About from "../components/About"

export default function AboutPage() {
  return (
    <>
      <Menu />
      <div className="banner-page">
        <h1>Nosotros</h1>
      </div>
      <About />
      <Footer />
    </>
  )
}
