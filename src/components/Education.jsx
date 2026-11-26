function Education({ coursework }) {
    return (
        <div className="resume-section-wrapper">
            <p className="resume-header resume-paragraph">Education</p>
            <hr className="resume-divider"/>
            <div className="resume-subheading-wrapper">
                <div className="resume-subheading">
                    <p className="resume-paragraph"><strong>University of Waterloo</strong></p>
                    <p className="resume-paragraph">June 2027 (Expected)</p>
                </div>
                <div className="resume-subheading">
                    <p className="italicized resume-paragraph">Honours Bachelor of Computer Science, Business Specialization</p>
                    <p className="italicized resume-paragraph">Waterloo, ON</p>
                </div>
            </div>
            <p className="resume-paragraph"><strong>Relevant Coursework:</strong> {coursework}</p>
        </div>
    )
}

export default Education;