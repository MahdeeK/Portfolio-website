import "./ResumeComponents.css"

function ResumeSection({ title, items }) {
    return (
        <div className="resume-section-wrapper">
            <p className="resume-header resume-paragraph">{title}</p>
            <hr className="resume-divider"/>
            {items.map((item) => (
                <div className="resume-item-wrapper" key={item.title}>
                    <div className="desktop-subheading resume-subheading-wrapper">
                        <div className="resume-subheading">
                            <p className="resume-paragraph">
                                <strong>{item.title}</strong> | <span className="italicized">{item.skills}</span>
                            </p>
                            <p className="resume-paragraph">{item.date}</p>
                        </div>
                        <div className="resume-subheading">
                            {item.jobTitle && (
                                <p className="italicized resume-paragraph">{item.jobTitle}</p>
                            )}
                            {item.location && (
                                <p className="italicized resume-paragraph">{item.location}</p>
                            )}
                        </div>
                    </div>
                    <div className="mobile-subheading resume-subheading-wrapper">
                        <div className="resume-subheading">
                            <p className="resume-paragraph">
                                <strong>{item.title}</strong>
                            </p>
                            <p className="resume-paragraph">
                                <span className="italicized">{item.skills}</span>
                            </p>
                            <p className="resume-paragraph">
                                {item.date}
                            </p>
                            {item.jobTitle && (
                                <p className="italicized resume-paragraph">{item.jobTitle}</p>
                            )}
                            {item.location && (
                                <p className="italicized resume-paragraph">{item.location}</p>
                            )}
                        </div>
                    </div>

                    <ul className="bulleted-list">
                        {item.bullets.map((bullet, index) => (
                            <li className="bullet-points" style={{marginBottom: "8px" }} key={index}>{bullet}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}

export default ResumeSection