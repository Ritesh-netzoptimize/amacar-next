import Header from '../components/Layout/Header/Header.jsx'
import Footer from '../components/Layout/Footer/Footer.jsx'
import HomePage from '../Pages/HomePage.jsx'

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-0 bg-white">
        <HomePage />
      </main>
      <Footer />
    </>
  )
}
