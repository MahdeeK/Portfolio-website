import { Link } from 'react-router-dom'
import './Homepage.css'
import Footer from './components/Footer.jsx'
import HeroNav from './components/HeroNav.jsx'
import WorksItem from './components/Works.jsx'
import PageTransition from './components/PageTransition.jsx'
import Spline from '@splinetool/react-spline'

function Homepage() {
  return (
    <PageTransition>
      <Hero />
      <Works />
      <Footer />
    </PageTransition>
  )
}

export default Homepage

/* function Hero () {
  return (
    <header className="viewport-content" id="home">
      <HeroNav />
      <div className="hero-text-container">
        <div className="hero-text">
          <h1 className="full-name">MAHDEE KHANDOKAR</h1>
          <p className="title">Hybrid Designer & Developer. I bridge the gap between creative vision and technical execution to deliver end-to-end digital products. Currently seeking 2026 Internship opportunities.</p>
        </div>
      </div>
    </header>
  )
} */

function Hero () {
  return (
    <header className="viewport-content">
      {/* <Spline scene={`${import.meta.env.BASE_URL}/background-scene.splinecode`} className="hero-video"/> */}
      <video src={`${import.meta.env.BASE_URL}/videos/HeroBackground.mp4`} className="hero-video" autoPlay playsInline loop muted></video>
      <HeroNav />
      <div className="hero-content">
        <div className="name-container">
          <p className="firstname">MAHDEE</p>
          <p className="lastname">KHANDOKAR</p>
        </div>
        <div className="title-container">
          <div className="horizontal-line"></div>
          <div className="titles">
            <p>Developer</p>
            <p>Designer</p>
            <p>Analyst</p>
          </div>
        </div>
      </div>
    </header>
  )
}

function Works () {
  const Projects = [
    {
        id: 1,
        title: "CrowdLess",
        tags: "UX Research, UI/UX Design, Prototyping",
        image: `${import.meta.env.BASE_URL}pictures/CrowdLess_Poster.png`,
        alt: "CrowdLess Project", 
    },
    {
        id: 2,
        title: "BMW Homepage Redesign Concept",
        tags: "UI/UX Design, Front-End Development",
        image: `${import.meta.env.BASE_URL}pictures/bmwhomepagedesign.png`,
        alt: "BMW Project", 
    },
    {
        id: 3,
        title: "Portfolio",
        tags: "UI/UX Design, Front-End Development",
        image: `${import.meta.env.BASE_URL}pictures/aboutpagehero.png`,
        alt: "Portfolio Project",
    },
    {
        id: 4,
        title: "Rocksteady Website Redesign Concept",
        tags: "UI/UX Design",
        image: `${import.meta.env.BASE_URL}pictures/rocksteady.png`,
        alt: "Rocksteady Project",
    },
    {
        id: 5,
        title: "Receiptly",
        tags: "UI/UX Design",
        image: `${import.meta.env.BASE_URL}pictures/receiptlyimage(1).png`,
        alt: "Receiptly Project", 
    },
    {
        id: 6,
        title: "Pokedex",
        tags: "Full-Stack Development",
        image: `${import.meta.env.BASE_URL}pictures/PokedexHomepage.png`,
        alt: "Pokedex Project",
    }

  ];
  return (
      <div className="works-section content-wrapper" id="works">
          {Projects.map((project) => {
            return (
              <Link to={`/project${project.id}`} key={project.id} style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                <WorksItem project={project}/>
              </Link>
            );
          })}
      </div>
  )
}