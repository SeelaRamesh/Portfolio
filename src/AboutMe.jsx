import "./CSS/AboutMe.css"
import "./CSS/MobileCSS/AboutMeMobile.css"

export default function About(){
    return (
        <section id="aboutme">
            <div id="image-widget">
                <img srcSet="src/assets/2.jpg" alt="" />
                <h1>Ramesh Seela</h1>
            </div>

            <div id="about-information">
                <h1>About Me</h1>
                <p>I am a developer specializing in frontend and full-stack development. I love crafting engaging user
                    experiences with clean code and modern design principles. My passion is solving problems and
                    building projects that make a difference.

                    Technologies I commonly work with include JavaScript, HTML5, CSS3, Python , SQL, Machine Learning ,
                    Deep Learning ..more</p>
                
                <h1>Working Tools</h1>
                <div id="working-tools">
                     <div className="tool_widget">
                        <i className="fa-brands fa-python"></i>
                        <h3>Python</h3>
                    </div>
                    <div className="tool_widget">
                        <i className="fa-brands fa-html5"></i>
                        <h3>HTML</h3>
                    </div>
                    <div className="tool_widget">
                        <i className="fa-brands fa-css3-alt"></i>
                        <h3>CSS</h3>
                    </div>
                    <div className="tool_widget">
                        <i className="fa-brands fa-square-js"></i>
                        <h3>JavaScript</h3>
                    </div>
                    <div className="tool_widget">
                        <i className="fa-brands fa-react"></i>
                        <h3>React</h3>
                    </div>
                    <div className="tool_widget">
                        <i className="fa-brands fa-node-js"></i>
                        <h3>Node.js</h3>
                    </div>
                    <div className="tool_widget">
                        <i className="fa-solid fa-database"></i>
                        <h3>SQL</h3>
                    </div>
                    <div className="tool_widget">
                        <i className="fa-solid fa-leaf"></i>
                        <h3>MongoDB</h3>
                    </div>
                   
                </div>
            </div>

        </section>

    )
}