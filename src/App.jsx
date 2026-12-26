import ScrollProgress from "./components/ScrollProgress.jsx";
import Contact from "./components/Contact.jsx";
import Projects from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";
import Skills from "./components/Skills.jsx";
import About from './components/About.jsx';
import Hero from './components/Hero.jsx'
function App() {
  return (
      <>
        <ScrollProgress />
        <main>
           <Hero />
           <About />
           <Skills />
           <Experience />
           <Projects />
           <Contact />
        </main>
      </>
  )
}
export default App