function Skills({ items }) {
    return (
        <div>
            <p className="resume-header resume-paragraph"><strong>Technical Skills</strong></p>
            <hr />
            {items.map((item, index) => (
                <p className="skills-paragraph" key={index}>{item}</p>
            ))}
        </div>
    )
}

export default Skills