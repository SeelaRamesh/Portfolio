import "./CSS/ProjectCard.css";
import "./CSS/MobileCSS/ProjectCardMobile.css";


export default function ProjectCard({project}){
    console.log("iam executed from project card",project);
    return(
        <div className="Project-card" >
            <h1 className="Project-card-title"><b>Title: </b>{project.title}</h1>
            <div className="Project-description-section">
                <p className="Project-card-description"><i><b>Description: </b></i>{project.description}</p>
                <img className="Project-image" srcSet={project.imgsrc} alt="project-homepage" />
            </div>
            <div className="tools-used">
                <h1 className="tools-used-title">tools used :</h1>
                {project.tools.map((item,index)=>
                    <div className="projectcard-tool-widget" key={index}>{item}</div>
                )}
            </div>
            <div className="project-links">
                <a href={project.preview} target="_blank">Pre-view</a>
                <a href={project.github} target="_blank">GitHub</a>
            </div>
        </div>
    )
}