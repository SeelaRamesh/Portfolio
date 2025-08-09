import ProjectCard from "./ProjectCard";
import "./CSS/ProjectSection.css";

export default function Projects(){
    const projects = [
        {
            "title":"ENGINEERING MCQ'S",
            "description":`
            This project is a web-based MCQ practice platform designed to provide a seamless and interactive learning experience. The application is built using standard web technologies (HTML, CSS, and JavaScript) to ensure a responsive and intuitive user interface. It leverages a Google Spreadsheet as a flexible and easily manageable database to store a wide range of multiple-choice questions organized by subject and year.

            Key features include:

            Subject and Year Selection: Users can choose from different subjects and academic years to customize their practice tests.

            Instant Feedback: After submitting a test, the application displays immediate results, highlighting the correct and incorrect answers on the same page.

            Retake Functionality: Users can easily reset the test and take a new one, allowing for repeated practice.`,
            "tools":["HTML" , "CSS" , "JavaScript", "Google Spreadsheets"],
            "github":"https://github.com/SeelaRamesh/EngineeringMCQ.git",
            "preview":"https://engineeringmcqs.netlify.app/",
            "imgsrc":"src/assets/mcqsHome.JPG"
        }
    ]

    const allProjects = projects.map((item,index)=>
                <ProjectCard project={item} key={index}/>)

    console.log(allProjects);


    return(
        <div id="project-section">
            <h1 id="project-section-title">MY PROJECTS </h1>
            {allProjects}
        </div>
  
    )
}