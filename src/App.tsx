import { Capabilities } from './components/Capabilities'
import { Contact } from './components/Contact'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Showcase } from './components/Showcase'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <a className="skip-link" href="#content">
        Перейти к содержанию
      </a>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main id="content">
        <Hero />
        <Showcase />
        <Capabilities />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
