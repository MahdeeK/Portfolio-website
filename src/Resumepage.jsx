import HeroNav from "./components/HeroNav.jsx";
import Footer from "./components/Footer.jsx";
import { motion } from 'framer-motion';
import { useState } from "react";
import { useMediaQuery } from "react-responsive";
import "./Resume.css";
import PageTransition from './components/PageTransition.jsx';
import ResumeSection from './components/ResumeSection.jsx';
import Education from './components/Education.jsx';
import Skills from './components/Skills.jsx';

const resumes = {
    software: {
        title: "Software Engineering",
        description: "For software engineering, full-stack, mobile, and technical roles.",
        pdf: `${import.meta.env.BASE_URL}Mahdee_Khandokar_Resume_Software.pdf`,

        coursework: "Compilers, Operating Systems, Data Structures, Computer Networks, Distributed Systems (In Progress), Database Management, Object-Oriented Programming, Application Development",

        experience: [
            {
                title: "Extern, TruBridge",
                skills: "Python, Pandas, NumPy, Excel, Google Colab",
                date: "June 2026 - July 2026",
                jobTitle: "Extern", 
                location: "Remote",
                bullets: [
                    <>
                        Filtered a 233-record healthcare dataset from the Global Burden of Disease database, 
                        narrowing it to 117 relevant records through additional Excel-based cleaning.
                    </>,
                    <>
                        Used Python, Pandas, and NumPy to 
                            identify duplicates, handle nulls, calculate averages, and generate
                            visualizations
                         to explore demographic and time-based trends.
                    </>,
                    <>
                        Analyzed YLL/YLD ratios in Excel across male and female populations, 22 super regions, and 6 SDI levels, 
                        identifying socioeconomic and geographic trends.
                    </>,
                    <>
                        Synthesized findings into 3+ recommendations across SDI levels and validated AI-assisted analysis against source data 
                        to support stakeholder-facing conclusions.
                    </>
                ]
            },
            {
                title: "Futures Lab x Google Learning Re-imagined Workshop",
                skills: "Google AI Studio",
                date: "January 2026 – March 2026",
                jobTitle: "Team Member", 
                location: "Waterloo, ON",
                bullets: [
                    <>
                       Prototyped an AI-assisted sign-language learning application using Google AI Studio, iterating through 
                       4+ prompt checkpoints to refine model-generated feedback.
                    </>,
                    <>
                        Evaluated the prototype with 4+ users, refining model outputs and interaction flows for consistency, usability, and 
                        instructional quality based on user feedback.
                    </>,
                    <>
                        Presented the prototype, technical approach, and design decisions to 10+ attendees at the Google Symposium.
                    </>
                ]  
            },
            {
                title: "UWMSA",
                skills: "React, TypeScript, Figma, Trello",
                date: "January 2025 – April 2025",
                jobTitle: "Tech Lead", 
                location: "Waterloo, ON",
                bullets: [
                    <>
                       Shipped React + TypeScript features for a UWMSA mobile application with 600+ installs across iOS and Android.
                    </>,
                    <>
                        Implemented a new halal food map location and 99 Names of Allah page, translating Figma designs and product 
                        requirements into functional interfaces.
                    </>,
                    <>
                        Debugged the compass and sliding navigation bar, resolving interaction issues and iterating on features based on 
                        team feedback in an Agile environment.
                    </>
                ]  
            }
        ],
        
        projects: [
            {
                title: "Cross Clues App",
                skills: "Kotlin, Jetpack Compose, Supabase, Gradle, Figma",
                date: "January 2026 – April 2026",
                bullets: [
                    <>
                       Engineered a cross-platform Windows/macOS application implementing 11 features 
                       as part of a 3-person team, including authentication, social functionality, and customizable gameplay.
                    </>,
                    <>
                        Implemented 
                            custom decks/words, game modes, timers, grid sizes, game summaries, early termination, and
                            exact-settings restarts.
                        
                    </>,
                    <>
                        Applied MVVM architecture to separate presentation, domain logic, and data layers, integrating Supabase for 
                        authentication and persistent storage.
                    </>,
                    <>
                        Developed and ran 45 unit tests using Kotlin Test to validate functionality and catch regressions during feature 
                        development.
                    </>
                ]  
            },
            {
                title: "Pokédex",
                skills: "React, Node.js, MySQL, Tailwind CSS, GitHub",
                date: "May 2025 – August 2025",
                bullets: [
                    <>
                       Built a full-stack Pokémon trading platform with React, Node.js, and MySQL, implementing authentication, 
                       CRUD operations, user search, and Pokémon trading.
                    </>,
                    <>
                        Designed a relational database model for users, Pokémon collections, and transactions, defining relationships and 
                        data assumptions for trading workflows.
                    </>,
                    <>
                        Implemented 10 user-facing features, including authentication, account creation, Pokémon tagging, manual Pokémon 
                        entry, and user search.
                    </>
                ]
            }
        ],

        skills: [
            <>
                <strong>Languages:</strong> Python, C, C++, JavaScript, TypeScript, Kotlin, SQL, Bash, HTML/CSS 
            </>,
            <>
                <strong>Frameworks & Libraries:</strong> React, Node.js, Vite, Expo, Jetpack Compose, Tailwind CSS, Framer Motion
            </>,
            <>
                <strong>Tools & Platforms:</strong> Git, GitHub, GitHub Actions, Docker, AWS, MySQL, MongoDB, Supabase, Figma, Jira, Trello, 
                Google Colab
            </>
        ]
    },

    analytics: {
        title: "Data & Business Analytics",
        description: "For data analyst, business analyst, product analyst, BI, and related roles.",
        pdf: `${import.meta.env.BASE_URL}Mahdee_Khandokar_Resume_Data.pdf`,

        coursework: "Probability, Linear Algebra, Calculus, Discrete Mathematics, Database Management, Data Structures, Business Technology & Infrastructure, Entrepreneurship, Microeconomics, Macroeconomics",

        experience: [
            {
                title: "Equity Research Extern",
                skills: "Excel, Antigravity, Gemini",
                date: "July 2026 – October 2026",
                jobTitle: "Extern", 
                location: "Remote",
                bullets: [
                    <>
                       Conducted equity research on Funko, analyzing its business segment, 8 operating drivers, 
                       share-price history, catalysts, risks, insider transactions, competitive positioning, and company outlook using 
                       10-K filings, investor presentations, press releases, and external research.
                    </>,
                    <>
                       Performed comparable company analysis across 3 companies and 
                           precedent transaction analysis across 2
                           transactions, alongside DCF valuation
                       , to assess intrinsic value and benchmark Funko against relevant market data.
                    </>,
                    <>
                        Built 5-year projections across the income statement, balance sheet, and cash flow statement and 
                        developed base, bull, and bear scenarios to evaluate potential outcomes under different operating assumptions.
                    </>,
                    <>
                        Leveraged AI-assisted tools for research, financial model development, valuation tables, and investment memo 
                        drafting, validating outputs against source filings and analysis before producing a hold recommendation.
                    </>
                ]  
            },
            {
                title: "Extern, TruBridge",
                skills: "Python, Pandas, NumPy, Excel, Google Colab",
                date: "June 2026 - July 2026",
                jobTitle: "Extern", 
                location: "Remote",
                bullets: [
                    <>
                        Cleaned and analyzed a 233-record healthcare dataset from the Global Burden of Disease database, narrowing it to 
                        117 relevant records through Excel-based filtering and data cleaning.
                    </>,
                    <>
                        Used Python, Pandas, and NumPy to identify duplicates, handle nulls, calculate averages, and 
                        analyze DALY, YLL, and YLD metrics across 1990–2023.
                    </>,
                    <>
                        Analyzed age-standardized data across 22 regions, 6 SDI levels, and male/female populations, examining 
                        YLL/YLD ratios and asthma risk from air pollution to identify socioeconomic and geographic trends.
                    </>,
                    <>
                        Created 4+ visualizations and synthesized findings into 3+ recommendations, identifying higher 
                        death-to-living-with-disease ratios in lower-income regions and differing gender patterns across developing and 
                        industrialized regions.
                    </>
                ]
            }
        ],
        
        projects: [
            {
                title: "Stock Analysis Pipeline",
                skills: "Python, Alpha Vantage API, Excel, Power BI",
                date: "November 2024",
                bullets: [
                    <>
                       Built a Python workflow using the Alpha Vantage API to retrieve daily market data for 
                       Apple, Microsoft, and Dell, using Python’s schedule and time libraries to trigger daily data 
                       collection at 9 AM while the script is running.
                    </>,
                    <>
                        Structured market data across 10 fields and analyzed a 301-record dataset, including open, high, low, close, volume, 
                        price changes, and daily returns
                    </>,
                    <>
                        Calculated and visualized 10+ performance measures, including monthly price changes, average highs/lows, daily 
                        returns, volatility, trading volume, and maximum/minimum returns using Power BI tables, bar charts, and line graphs.
                    </>
                ]  
            },
            {
                title: "Wealthsimple Live Case Study",
                skills: "Business Analysis, Strategy, Financial Analysis",
                date: "September 2022 – December 2022",
                bullets: [
                    <>
                       Developed an implementation strategy within a $5M budget, estimating approximately 
                       $500K in implementation costs and allocating remaining resources toward initiatives designed to increase 
                       student engagement and product adoption.
                    </>,
                    <>
                        Designed a strategy targeting 70% student engagement and a minimum $50 return per student within one year, 
                        with conservative research-based estimates projecting 100% engagement for Wealthsimple Cash and 
                        approximately 40–45% engagement across other products, while modeling 
                        $42K–$62.5K in potential value for participating universities to reinvest in university initiatives.
                    </>,
                    <>
                        Applied PEST, Porter’s Five Forces, Diamond-E, cost-benefit analysis, heat maps, and contingency planning 
                        to evaluate strategic alternatives, implementation risks, and expected outcomes.
                    </>,
                    <>
                        Led a 4-person team in an interclass competition with 500+ students, facilitating weekly Scrum meetings and 
                        coordinating project deliverables.
                    </>
                ]
            }
        ],

        skills: [
            <>
                <strong>Languages:</strong> Python, SQL, C, C++, JavaScript, TypeScript, Kotlin, Bash, HTML/CSS 
            </>,
            <>
                <strong>Data & Analytics:</strong> Pandas, NumPy, Excel, Power BI, MySQL
            </>,
            <>
                <strong>Tools & Platforms:</strong> Git, GitHub, GitHub Actions, AWS, Google Colab, Supabase, Jira, Trello
            </>
        ]
    },

    design: {
        title: "UI/UX & Frontend",
        description: "For UX, product design, frontend, and UI-focused roles.",
        pdf: `${import.meta.env.BASE_URL}Mahdee_Khandokar_Resume_Design.pdf`,

        coursework: "Human-Computer Interaction, Application Development, Object-Oriented Programming, Data Structures, Database Management, Business Technology & Infrastructure, Public Speaking",

        experience: [
            {
                title: "Futures Lab x Google Learning Re-imagined Workshop",
                skills: "Google AI Studio",
                date: "January 2026 - March 2026",
                jobTitle: "Team Member", 
                location: "Waterloo, ON",
                bullets: [
                    <>
                       Prototyped an AI-assisted sign-language learning application as part of a 4-person team, iterating through 
                       4+ prompt checkpoints to refine generated feedback and interaction flows.
                    </>,
                    <>
                       Evaluated the prototype with 4+ users across multiple testing sessions, incorporating feedback on 
                       consistency, usability, and instructional quality into subsequent iterations.
                    </>,
                    <>
                        Presented the prototype, technical approach, and design decisions to 10+ attendees at the Google Symposium.
                    </>
                ]  
            },
            {
                title: "UWMSA",
                skills: "React, TypeScript, Figma, Trello",
                date: "January 2025 – April 2025",
                jobTitle: "Tech Lead", 
                location: "Waterloo, ON",
                bullets: [
                    <>
                       Shipped React + TypeScript features for a UWMSA mobile application with 600+ installs across iOS and Android
                       while collaborating with a 6-person team.
                    </>,
                    <>
                        Designed the 99 Names of Allah interface, creating 4 visual variations with distinct color schemes and effects, and 
                        contributed to implementation.
                    </>,
                    <>
                        Designed the Qibla compass access flow and implemented an individual halal food-map entry, debugging compass 
                        and navigation interactions based on team feedback in an Agile environment.
                    </>,
                    <>
                        Proposed contextual pop-ups for the 99 Names of Allah feature to provide additional meaning and usage 
                        information; the concept was positively received but deferred due to project scope.
                    </>
                ]  
            }
        ],
        
        projects: [
            {
                title: "CrowdLess",
                skills: "Figma, UX Research, Prototyping ",
                date: "May 2026 - August 2026",
                bullets: [
                    <>
                       Initiated the app concept and name during early ideation with a 3-person group, facilitating discussions and 
                       documenting decisions as the team expanded to 5 members.
                    </>,
                    <>
                        Contributed to user interviews, questionnaire development, insight synthesis, and affinity mapping, 
                        translating research findings into user stories, feature concepts, and 5 user flows.
                    </>,
                    <>
                        Developed the majority of the low-fidelity prototype and led creation of the 20-screen high-fidelity prototype, with 
                        44 total prototype screens supporting interactive flows.
                    </>,
                    <>
                        Participated in controlled user evaluations and iterative design refinement across 2 evaluation tasks, helping
                        identify and resolve usability and interaction issues.
                    </>
                ]  
            },
            {
                title: "BMW Canada Homepage Redesign",
                skills: "Figma, React, Vite, GitHub Actions, DaVinci Resolve",
                date: "December 2025",
                bullets: [
                    <>
                       Redesigned 6+ homepage sections to improve content hierarchy, navigation, grouping, and brand alignment 
                       while introducing new vehicle configuration and model-group experiences.
                    </>,
                    <>
                        Conducted UX benchmarking across 6 automotive and luxury websites to inform layout, interaction, branding, 
                        and information architecture decisions.
                    </>,
                    <>
                        Designed responsive desktop, tablet, and mobile layouts and built a React/Vite prototype covering 
                        8 BMW model groups to validate carousel interactions and motion pacing.
                    </>,
                    <>
                        Edited 9 BMW video assets and 8 poster images in DaVinci Resolve, selecting media to communicate the purpose 
                        and value of each vehicle group.
                    </>
                ]
            },
            {
                title: "Portfolio Website",
                skills: "React, Vite, Figma, Framer Motion, GitHub Actions, DaVinci Resolve",
                date: "September 2023 - Present",
                bullets: [
                    <>
                       Designed and developed an 8-page portfolio combining UI/UX case studies with a responsive React frontend, iterating 
                       through 4+ major design versions to refine layout, branding, and interaction.
                    </>,
                    <>
                        Implemented 9+ distinct animation and interaction patterns using Framer Motion, including scroll reveals, page 
                        transitions, hover interactions, and content transitions.
                    </>,
                    <>
                        Deployed and maintained the portfolio through GitHub Actions, refining responsive layouts and interactive experiences 
                        across project and informational pages.
                    </>
                ]
            }
        ],

        skills: [
            <>
                <strong>UI/UX:</strong> Figma, Wireframing, Prototyping, User Flows, User Research, Usability Testing, Responsive Design, Accessibility, 
                Visual Hierarchy, Information Architecture 
            </>,
            <>
                <strong>Frontend:</strong> React, TypeScript, JavaScript, HTML/CSS, Vite, Tailwind CSS, Framer Motion, Expo
            </>,
            <>
                <strong>Tools:</strong> Git, GitHub, GitHub Actions, DaVinci Resolve, Spline, Framer, Xcode, Jira, Trello
            </>
        ]
    }
}

function Resumepage() {
    const [selectedResume, setSelectedResume] = useState("software");

    return (
        <PageTransition>
            <HeroNav />
            <ResumeTab selectedResume={selectedResume} setSelectedResume={setSelectedResume}/>
            <ResumeContent resume={resumes[selectedResume]}/>
            <Footer />
        </PageTransition>
    )
}

export default Resumepage


function ResumeTab({ selectedResume, setSelectedResume }) {
    const isDesktop = useMediaQuery({ query: '(min-width: 650px)' })
    const tabs = [
        {id: "software", label: isDesktop ? "Software Engineering" : "SWE" },
        {id: "analytics", label: isDesktop ? "Data & Business Analytics" : "Analytics" },
        {id: "design", label: isDesktop ? "UI/UX & Frontend" : "UI/UX & FE"}
    ];

    return (
        <div className="content-wrapper centred-container" style={{ maxWidth: "700px", margin: "auto", paddingInline: "clamp(16px, 2vw, 32px)"}}>
            <p style={{fontStyle: "italic"}}>Choose the version that best matches the role you are hiring for.</p>
            <div className="tab-wrapper">
                <ul className="tab">
                    {tabs.map((tab) => {
                        return (
                        <li 
                            key={tab.id}
                            className={selectedResume === tab.id ? "active" : ""}
                            onClick={() => setSelectedResume(tab.id)}
                        >
                            {tab.label}
                            {selectedResume === tab.id && (
                                <motion.div
                                    className="tab-underline"
                                    layoutId="activeTabUnderline"
                                    transition={{ type: "spring", stiffness: 500, damping: 60 }}
                                />
                            )}
                        </li>
                    )})}
                </ul>
            </div>
        </div>
    )
}

function ResumeContent({ resume }) {
    return (
        <div className="content-wrapper resume-wrapper">
                <div className="resume-description-wrapper">
                    <p>{resume.description}</p>
                    <a 
                        className="resume-download-button" 
                        href={resume.pdf} 
                        download="Mahdee_Khandokar_Resume.pdf"
                    >
                        Download PDF
                    </a>
                </div>
                <Education coursework={resume.coursework}/>
                <ResumeSection 
                    title="Professional Experience"
                    items={resume.experience}
                />
                <ResumeSection 
                    title="Projects"
                    items={resume.projects}
                />
                <Skills items={resume.skills}/>
        </div>
    )
}