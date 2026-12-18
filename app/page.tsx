import About from '../sections/About'
import Contact from '../sections/Contact'
import Experience from '../sections/Experience'
import Hero from '../sections/Hero'
import Projects from '../sections/Projects'
import Skills from '../sections/Skills'
import Footer from '../components/Footer'
import Boot from '../components/Boot'
import Cursor from '../components/Cursor'
import Nav from '../components/Nav'
import ScrollProgress from '../components/ScrollProgress'
import SmoothScroll from '../components/SmoothScroll'
import Marquee from '../components/Marquee'

export default function Home () {
  return (
    <SmoothScroll>
      <main className='home relative'>
        <Boot />
        <ScrollProgress />
        <Cursor />
        <div className='grain' />
        <Nav />
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Marquee
          reverse
          outline={false}
          items={['Passwordless auth', 'API security', 'Reverse engineering', 'Voice AI', 'Threat modelling', 'Infra hardening', 'Computer vision']}
        />
        <About />
        <Contact />
        <Footer />
      </main>
    </SmoothScroll>
  )
}
