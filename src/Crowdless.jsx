import HeroNav from "./components/HeroNav.jsx";
import Footer from "./components/Footer.jsx";
import { motion } from 'framer-motion';
import "./Projects.css";
import PageTransition from './components/PageTransition.jsx';

const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

const item = {
    hidden: { opacity: 0, y: 40 },
    show: { 
        opacity: 1, 
        y: 0,
        transition: {
            duration: 0.7,
            ease: "easeInOut"
        }
    }
};

function Crowdless() {
    return (
        <PageTransition>
            <Hero />
            <Summary />
            <Process />
            <Research />
            <Wireframing />
            <Design />
            <Development />
            <Conclusion />
            <Footer />
        </PageTransition>
    )
}

export default Crowdless

function Hero() {
    return (
        <header className="viewport-content" 
        style={{
        backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 100%), url(${import.meta.env.BASE_URL}pictures/CrowdLess_Poster.png)`, 
        backgroundRepeat: "no-repeat", 
        backgroundSize: "cover",
        backgroundPosition: "50% 50%",
        backgroundColor: "rgba(0, 0, 0, 0.75)",
        backgroundBlendMode: "overlay"
        }}>
            <HeroNav />
            <div className="hero-text-container">
                <h1 className="project-title"><a href="https://www.figma.com/proto/Nj0fQGMGoludnuC3Z3cMqj/CS449-Prototype?node-id=331-2375&p=f&t=RkY9Q0Ab5UAM44op-1&scaling=scale-down&content-scaling=fixed&page-id=176%3A366&starting-point-node-id=331%3A2375&show-proto-sidebar=1" target="_blank">CrowdLess</a></h1>
                <p className="project-caption">
                    An end-to-end product development project focused on helping users avoid crowded places, save time, 
                    and make more informed decisions through UX research, UI design, and product development.
                </p>
            </div>
        </header>
    )
}

function Summary() {
    return (
        <motion.section 
        className="content-container" 
        initial={{opacity: 0, y: 40}}
        whileInView={{opacity: 1, y: 0}}
        transition={{duration: 0.7, ease: "easeInOut"}}
        viewport={{ once: true, amount: 0.2 }}>
            <h1
            className="project-heading"
            >
                Project Summary
            </h1>
            <div 
            className="summary-stats-container"
            >
                <div className="summary-text">
                    <div className="problem-statement-container" style={{marginBottom: "32px"}}>
                        <h2 className="summary-headline">Problem</h2>
                        <p className="summary-text">
                            Visiting popular locations can often mean dealing with unexpected crowds, long wait times, and difficulty finding a comfortable place 
                            to spend time. People may have limited information about how busy a location is before visiting, making it difficult to plan their outings 
                            or find less-crowded alternatives. This can lead to wasted time and a less enjoyable overall experience.
                        </p>
                    </div>
                    <div className="solution-statement-container" style={{marginBottom: "48px"}}>
                        <h2 className="summary-headline">Solution</h2>
                        <p className="summary-text">
                            CrowdLess is a mobile application concept designed to help users discover less-crowded locations and make more informed decisions about where to go. 
                            Through a user-centered interface and real-time, location-based information, the application aims to make it easier to identify suitable places while 
                            avoiding unnecessary crowds.
                        </p>
                    </div>
                    <p className="motivation-text">
                        We chose this concept because crowded places are something virtually everyone encounters. We saw an opportunity to address this relatable problem by exploring 
                        how real-time crowd information could help people make informed decisions, avoid busy locations, and save time. This idea became the foundation for CrowdLess, 
                        which we developed into a user-centered mobile application through research and iterative design.
                    </p>
                </div>
                <div className="key-stats">
                    <ul>
                        <li className="summary-list-item">
                            <h2 className="summary-headline" style={{marginBottom: "8px"}}>Project Type</h2>
                            <p style={{margin: "0px"}}>Academic HCI Project</p>
                        </li>
                        <li className="summary-list-item">
                            <h2 className="summary-headline" style={{marginBottom: "8px"}}>Timeline</h2>
                            <p style={{margin: "0px"}}>~3 months</p>
                        </li>
                        <li className="summary-list-item">
                            <h2 className="summary-headline" style={{marginBottom: "8px"}}>Role</h2>
                            <p style={{margin: "0px"}}>Product Designer, UX Researcher & UI/UX Designer</p>
                        </li>
                        <li className="summary-list-item">
                            <h2 className="summary-headline" style={{marginBottom: "8px"}}>Design Stack</h2>
                            <p style={{margin: "0px"}}>Figma</p>
                        </li>
                        <li className="summary-list-item">
                            <h2 className="summary-headline" style={{marginBottom: "8px"}}>Prototyping</h2>
                            <p style={{margin: "0px"}}>Low-fi and Hi-fi</p>
                        </li>
                        <li className="summary-list-item">
                            <h2 className="summary-headline" style={{marginBottom: "8px"}}>Links</h2>
                            <div style={{margin: "0px"}}><a className="summary-links" href="https://www.figma.com/proto/Nj0fQGMGoludnuC3Z3cMqj/CS449-Prototype?node-id=331-2375&p=f&t=RkY9Q0Ab5UAM44op-1&scaling=scale-down&content-scaling=fixed&page-id=176%3A366&starting-point-node-id=331%3A2375&show-proto-sidebar=1" target="_blank">Prototype</a>, <a className="summary-links" href="https://www.figma.com/design/Nj0fQGMGoludnuC3Z3cMqj/CS449-Prototype?node-id=176-366&t=cWIXxemcx3vhx5qD-1" target="_blank">Figma File</a></div>
                        </li>
                    </ul>
                </div>
            </div>
        </motion.section>
    )
}

function Process() {
    return (
        <section className="process-container">
            <h1 className="project-subheading" style={{marginBottom: "32px"}}>Our Process</h1>
            <motion.div 
            className="process-card-grid"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            >
                <motion.div className="process-card" variants={item}>
                    <div className="card-title-container">
                        <h1 className="process-card-number">01</h1>
                        <h1 className="process-card-title">Research</h1>
                    </div>
                    <p className="process-card-text">Conducting questionnaires and interviews to understand user needs and identify common frustrations with crowded locations.</p>
                </motion.div>
                <motion.div className="process-card" variants={item}>
                    <div className="card-title-container">
                        <h1 className="process-card-number">02</h1>
                        <h1 className="process-card-title">Ideation</h1>
                    </div>
                    <p className="process-card-text">Synthesizing findings through affinity mapping and establishing the application's core features.</p>
                </motion.div>
                <motion.div className="process-card" variants={item}>
                    <div className="card-title-container">
                        <h1 className="process-card-number">03</h1>
                        <h1 className="process-card-title">Wireframing</h1>
                    </div>
                    <p className="process-card-text">Creating low-fidelity wireframes to explore screen layouts, navigation, and user flows.</p>
                </motion.div>
                <motion.div className="process-card" variants={item}>
                    <div className="card-title-container">
                        <h1 className="process-card-number">04</h1>
                        <h1 className="process-card-title">Design</h1>
                    </div>
                    <p className="process-card-text">Developing high-fidelity interfaces in Figma, refining layouts and visual elements for a consistent user experience.</p>
                </motion.div>
                <motion.div className="process-card" variants={item}>
                    <div className="card-title-container">
                        <h1 className="process-card-number">05</h1>
                        <h1 className="process-card-title">Prototyping</h1>
                    </div>
                    <p className="process-card-text">Connecting screens and interactions in Figma to demonstrate the application's intended functionality and user flows.</p>
                </motion.div>
            </motion.div>
        </section>
    )
}

function Research() {
    return (
        <section className="content-container">
            <h1 className="project-heading">Research</h1>
            <p className="research-intro">
                We began by creating personas and empathy maps, alongside conducting questionnaires and interviews, to better understand people's experiences with crowded locations, 
                the challenges they face when visiting popular places, and what information would help them make more informed decisions. We then organized our findings using affinity 
                mapping to identify recurring themes and guide the direction of CrowdLess.
            </p>
            <div className="key-insights-container">
                <h1 className="project-subheading">Key Decisions & Insights</h1>
                <div className="two-column-grid">
                    <ul className="bulleted-list">
                        <li className="bullet-points">
                            <span className="bullet-heading">Crowding disrupts daily routines:</span> Participants generally found crowded locations frustrating and disruptive, often affecting their 
                            plans, routines, and overall experience when visiting popular places.
                        </li>
                        <li className="bullet-points" style={{marginBottom: "0px"}}>
                            <span className="bullet-heading">Demand for real-time information:</span> Interviewees responded positively to the idea of having access to real-time crowding information, 
                            as it would help them compare locations and make more informed decisions before heading out.
                        </li>
                    </ul>
                    <ul className="bulleted-list">
                        <li className="bullet-points">
                            <span className="bullet-heading">Reliance on past experiences and reviews:</span> Participants often relied on their own previous visits or reviews from others to determine whether a location 
                            was worth visiting, highlighting the importance of accessible and reliable information.
                        </li>
                        <li className="bullet-points">
                            <span className="bullet-heading">Simplifying decision-making:</span> Searching across multiple websites and platforms to find relevant information can add unnecessary effort. Consolidating 
                            this information alongside personalized, AI-powered recommendations could reduce cognitive load and make the decision-making process easier.
                        </li>
                    </ul>
                </div>
            </div>
            <motion.div 
            className="image-gallery"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            >
                    <motion.img src={`${import.meta.env.BASE_URL}pictures/CrowdLessPersona.png`} alt="User Persona (Natalie Berry)" variants={item}/>
                    <motion.img src={`${import.meta.env.BASE_URL}pictures/CrowdLessAffinityDiagram.png`} alt="Affinity Diagram" variants={item}/>
                    <motion.img src={`${import.meta.env.BASE_URL}pictures/CrowdLessStoryboard.png`} alt="Storyboard" variants={item}/>
                    <motion.img src={`${import.meta.env.BASE_URL}pictures/CrowdLessValuePropCanvas.png`} alt="Value Prop Canvas (Natalie Berry)" variants={item}/>
            </motion.div>
        </section>
    )
}

function Wireframing() {
    return (
        <section className="content-container">
            <h1 className="project-heading">Ideation & Wireframing</h1>
            <motion.div 
            className="image-gallery mobile-images"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            >
                    <motion.img src={`${import.meta.env.BASE_URL}pictures/CrowdLessLockscreen.png`} alt="Lockscreen" variants={item}/>
                    <motion.img src={`${import.meta.env.BASE_URL}pictures/CrowdLessAlertsLofi.png`} alt="Alerts Page" variants={item}/>
                    <motion.img src={`${import.meta.env.BASE_URL}pictures/CrowdLessLocationLofi.png`} alt="Location Details Page" variants={item}/>
                    <motion.img src={`${import.meta.env.BASE_URL}pictures/CrowdLessNotificationLofi.png`} alt="Notification Settings Page" variants={item}/>
            </motion.div>
        </section>
    )
}

function Design() {
    return (
        <section className="content-container">
            <h1 className="project-heading">Visual Design</h1>
            <motion.p 
            className="left-column-text"
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.7, ease: "easeInOut"}}
            viewport={{ once: true, amount: 0.3 }}
            >
                The visual design focused on creating a cohesive and approachable experience while making important 
                information easy to understand. We prioritized consistency, clear information hierarchy, and intuitive 
                interactions throughout the application.
            </motion.p>
                <div className="design-item">
                    <motion.img 
                    className="design-image" 
                    src={`${import.meta.env.BASE_URL}pictures/CrowdLessDesignSystem.png`}
                    alt="Design System"
                    initial={{opacity: 0, x: -40}}
                    whileInView={{opacity: 1, x: 0}}
                    transition={{duration: 0.7, ease: "easeInOut"}}
                    viewport={{ once: true, amount: 0 }} 
                    />
                    <motion.div
                    initial={{opacity: 0, x: 40}}
                    whileInView={{opacity: 1, x: 0}}
                    transition={{duration: 0.7, ease: "easeInOut"}}
                    viewport={{ once: true, amount: 0 }}
                    >
                        <h1 className="design-item-title">Inviting Visual Identity</h1>
                        <p className="design-item-text">
                            We used coral as the primary accent colour against a predominantly white background to create a warm and inviting 
                            appearance. A geometric typeface with rounded features, alongside rounded corners across cards and other UI elements, 
                            helped establish a softer and more approachable visual identity.
                        </p>
                    </motion.div>
                </div>
                <div className="design-item flipped-design">
                    <motion.div
                    initial={{opacity: 0, x: -40}}
                    whileInView={{opacity: 1, x: 0}}
                    transition={{duration: 0.7, ease: "easeInOut"}}
                    viewport={{ once: true, amount: 0 }}
                    >
                        <h1 className="design-item-title">Intuitive Crowding Indicators</h1>
                        <p className="design-item-text">
                            We incorporated red, yellow, and green to represent different levels of crowding, drawing on familiar 
                            colour associations to help users quickly understand how busy a location is. Pairing these colours with 
                            a capacity bar and percentage made it easier to interpret crowding information at a glance.
                        </p>
                    </motion.div>
                    <motion.img 
                    className="design-image mobile-design" 
                    src={`${import.meta.env.BASE_URL}pictures/CrowdLessHome.png`} 
                    alt="Homepage" 
                    initial={{opacity: 0, x: 40}}
                    whileInView={{opacity: 1, x: 0}}
                    transition={{duration: 0.7, ease: "easeInOut"}}
                    viewport={{ once: true, amount: 0 }} 
                    />
                </div>
                <div className="design-item">
                    <motion.img 
                    className="design-image" 
                    src={`${import.meta.env.BASE_URL}pictures/CrowdLessLocation.png`} 
                    alt="Location Details Page" 
                    initial={{opacity: 0, x: -40}}
                    whileInView={{opacity: 1, x: 0}}
                    transition={{duration: 0.7, ease: "easeInOut"}}
                    viewport={{ once: true, amount: 0 }} 
                    />
                    <motion.div
                    initial={{opacity: 0, x: 40}}
                    whileInView={{opacity: 1, x: 0}}
                    transition={{duration: 0.7, ease: "easeInOut"}}
                    viewport={{ once: true, amount: 0 }}
                    >
                        <h1 className="design-item-title">Information at a Glance</h1>
                        <p className="design-item-text">
                            We designed the location information screen to present the details users need to make informed 
                            decisions, with most information accessible without scrolling. This includes the location's image, name, 
                            type, distance, rating, operating hours, noise level, crowding, estimated wait time, available seating, 
                            and recent visits from friends. We also included an indicator showing whether crowding is increasing or decreasing. 
                            With a slight scroll, users can view a graph predicting occupancy over the next three hours, with the projected 
                            occupancy at the end of that period highlighted above the graph.
                        </p>
                    </motion.div>
                </div>
                <div className="design-item flipped-design">
                    <motion.div
                    initial={{opacity: 0, x: -40}}
                    whileInView={{opacity: 1, x: 0}}
                    transition={{duration: 0.7, ease: "easeInOut"}}
                    viewport={{ once: true, amount: 0 }}
                    >
                        <h1 className="design-item-title">Flexible and Intuitive Controls</h1>
                        <p className="design-item-text">
                            The notification settings page incorporated a variety of familiar controls, including range 
                            sliders, regular sliders, toggles, checkboxes, and steppers. We selected these components based 
                            on the type of setting being adjusted, allowing users to customize their preferences through 
                            straightforward and familiar interactions.
                        </p>
                    </motion.div>
                    <motion.img 
                    className="design-image mobile-design" 
                    src={`${import.meta.env.BASE_URL}pictures/CrowdLessNotification.png`} 
                    alt="Notification Settings" 
                    initial={{opacity: 0, x: 40}}
                    whileInView={{opacity: 1, x: 0}}
                    transition={{duration: 0.7, ease: "easeInOut"}}
                    viewport={{ once: true, amount: 0 }} 
                    />
                </div>
                <div className="design-item">
                    <motion.img 
                    className="design-image mobile-design" 
                    src={`${import.meta.env.BASE_URL}pictures/CrowdLessFavourites.png`} 
                    alt="Favourites Page" 
                    initial={{opacity: 0, x: -40}}
                    whileInView={{opacity: 1, x: 0}}
                    transition={{duration: 0.7, ease: "easeInOut"}}
                    viewport={{ once: true, amount: 0 }}
                    />
                    <motion.div
                    initial={{opacity: 0, x: 40}}
                    whileInView={{opacity: 1, x: 0}}
                    transition={{duration: 0.7, ease: "easeInOut"}}
                    viewport={{ once: true, amount: 0 }}
                    >
                        <h1 className="design-item-title">Accessible Navigation</h1>
                        <p className="design-item-text">
                            We used underlines to distinguish the active navigation tab rather than relying exclusively 
                            on colour. This provided an additional visual indicator to help users identify their current 
                            position within the application, including users who may have difficulty distinguishing certain colours.
                        </p>
                    </motion.div>
                </div>
        </section>
    )
}

function Development() {
    return (
        <section className="content-container">
            <h1 className="project-heading">High Fidelity Prototyping</h1>
            <div className="text-content-wrapper">
                <div className="development-text">
                    <p>
                        After completing the low-fidelity wireframes, I moved on to developing the high-fidelity prototype in Figma. 
                        This involved translating our initial concepts into detailed interfaces, establishing consistent components and 
                        layouts, and connecting individual screens to demonstrate the application's intended functionality. Throughout this 
                        process, I refined the prototype to improve usability and better communicate the overall user experience.
                    </p>
                    <div className="implementation-highlights">
                        <h1 className="project-subheading">Implementation Highlights</h1>
                        <ul className="bulleted-list">
                                <li className="bullet-points">
                                    <span className="bullet-heading">Interactive Prototyping:</span> Connected individual screens and incorporated interactive elements to simulate navigation and demonstrate the application's intended functionality.
                                </li>
                                <li className="bullet-points">
                                    <span className="bullet-heading">Reusable UI Components:</span> Established consistent interface elements across screens to maintain a cohesive design and simplify the process of making refinements.
                                </li>
                                <li className="bullet-points">
                                    <span className="bullet-heading">Persistent Component States:</span> Configured components such as sliders, toggles, and pill buttons to retain their selected states when users navigate away from a screen and return to it.
                                </li>
                        </ul>
                    </div>
                    </div>
                    <motion.video
                    src={`${import.meta.env.BASE_URL}videos/CrowdLessDemo.mov`} 
                    alt="Demo Video" 
                    initial={{opacity: 0, y: 40}}
                    whileInView={{opacity: 1, y: 0}}
                    transition={{duration: 0.7, ease: "easeInOut"}}
                    viewport={{ once: true, amount: 0.3 }}
                    autoPlay
                    muted
                    playsInline
                    controls
                    />
                    <div className="development-text">
                    <div className="technical-challenges">
                        <h1 className="project-subheading">Technical Challenges</h1>
                        <ul className="bulleted-list">
                                <li className="bullet-points">
                                    <span className="bullet-heading">Complex Interaction Simulation:</span> Recreating complex interactions required simplifying user flows to their most important steps and creating multiple screens with predefined information to simulate different outcomes.
                                </li>
                                <li className="bullet-points">
                                    <span className="bullet-heading">Component Limitations:</span> Certain components, such as sliders, were difficult to replicate accurately because Figma primarily allowed us to demonstrate their two extreme states. Supporting intermediate positions would have required creating and linking numerous additional component states.
                                </li>
                                <li className="bullet-points">
                                    <span className="bullet-heading">Navigation and Interaction Loops:</span> Ensuring screens were connected correctly and that interactions followed complete user flows required careful testing. For example, we had to account for transitions between empty and populated states, such as adding and deleting favourites or alerts, while ensuring users could navigate through these flows without encountering broken links or infinite loops.
                                </li>
                        </ul>
                    </div>
                    <p className="left-column-text">Despite these challenges, we developed a cohesive high-fidelity prototype that demonstrates CrowdLess's core features, interactions, and intended user experience.</p>
                </div>
            </div>
        </section>
    )
}

function Conclusion() {
    return (
        <motion.section 
        className="conclusion-container"
        initial={{opacity: 0, y: 40}}
        whileInView={{opacity: 1, y: 0}}
        transition={{duration: 0.7, ease: "easeInOut"}}
        viewport={{ once: true, amount: 0.2 }}
        >
            <h1 className="project-heading">Conclusion & Final Results</h1>
            <p className="conclusion-intro">
                CrowdLess successfully translates a common frustration with crowded locations into a user-centered mobile application concept.
                Through research, ideation, and iterative design, we developed a high-fidelity interactive prototype that brings together 
                location details, crowding information, and personalized features to help users make more informed decisions about where to go.
            </p>
            <div className="growth-container">
                <h1 className="project-subheading">Key Takeaways & Growth</h1>
                <div className="two-column-grid">
                    <ul className="bulleted-list">
                        <li className="bullet-points">
                            <span className="bullet-heading">User-Centered Design:</span> I gained a deeper understanding of how user research, interviews, and affinity mapping can uncover common frustrations and translate them into meaningful design decisions.
                        </li>
                        <li className="bullet-points" style={{marginBottom: "0px"}}>
                            <span className="bullet-heading">Interaction Design:</span> Developing the high-fidelity prototype strengthened my ability to design intuitive interfaces and simulate complex user interactions within Figma's prototyping environment.
                        </li>
                    </ul>
                    <ul className="bulleted-list">
                        <li className="bullet-points">
                            <span className="bullet-heading">Iterative Design:</span> I learned the importance of incorporating feedback and revisiting design decisions to improve usability, information hierarchy, and consistency across the application.
                        </li>
                        <li className="bullet-points">
                            <span className="bullet-heading">Collaborative Development:</span> Working within a team reinforced the importance of communication, documenting decisions, and balancing different perspectives throughout the design process.
                        </li>
                    </ul>
                </div>
            </div>
            <div className="next-steps-container">
                <h1 className="project-subheading">Next Steps</h1>
                <p className="next-steps-intro">If CrowdLess were to move beyond the prototype, the next phase would focus on implementing its core functionality and validating the experience with real users:</p>
                <div className="two-column-grid">
                    <ul className="bulleted-list">
                        <li className="bullet-points">
                            <span className="bullet-heading">Real-Time Data Integration:</span> Integrate location-based data sources to provide up-to-date information on crowding, wait times, noise levels, and available seating.
                        </li>
                        <li className="bullet-points" style={{marginBottom: "0px"}}>
                            <span className="bullet-heading">Occupancy Predictions:</span> Develop a system to analyze historical and real-time data to estimate future crowd levels and help users plan their visits.
                        </li>
                    </ul>
                    <ul className="bulleted-list">
                        <li className="bullet-points">
                            <span className="bullet-heading">Usability Testing:</span> Conduct further testing with a wider range of users to evaluate navigation, accessibility, and the usefulness of the application's features, refining the experience based on feedback.
                        </li>
                        <li className="bullet-points">
                            <span className="bullet-heading">AI-Powered Personalization:</span> Explore ways to integrate AI to analyze user behaviour, preferences, and past interactions to generate more relevant recommendations tailored to each user's interests and needs.
                        </li>
                    </ul>
                </div>
            </div>
            <p className="bottom-line"><span className="bullet-heading">The Bottom Line:</span> CrowdLess demonstrated how user research and thoughtful interface design can turn an everyday frustration into an opportunity for a meaningful digital product. The project reinforced the importance of understanding user needs, iterating on feedback, and designing experiences that make everyday decisions easier.</p>
        </motion.section>
    )
}