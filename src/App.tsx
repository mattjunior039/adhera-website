import { Nav } from './components/Nav'
import { Hero } from './sections/Hero'
import { Explorer } from './sections/Explorer'
import { Problem, HowItWorks, Comparison, Story, Team, Contact, Footer } from './sections/Homepage'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Problem />
        <HowItWorks />
        <Explorer />
        <Comparison />
        <Story />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
