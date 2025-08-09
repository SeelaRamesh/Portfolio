import "./CSS/Hero.css"
import "./CSS/mobileHome.css"


export default function Hero() {
    return (
        <section>

    <header>
        <div id="heading">Hey There ! <br/> I'm Seela Ramesh</div>
    </header>

    <main>
        <div id="hero">
            <div id="hero-information">
                <ul id="roles">
                    <li>Python Trainer</li>
                    <li>Full Stack AI Developer</li>
                </ul>
                <div id="social-links">
                    <a href="http://www.linkedin.com/in/seela-ramesh">linkdin</a>
                    <a href="https://github.com/SeelaRamesh">Github</a>
                    <a href="https://leetcode.com/u/Rameshseela/">LeetCode</a>
                    <a href="http://www.youtube.com/@Codingfataka">Youtube</a>
                    <a href="#" target="_blank" id="resume">Resume</a>
                </div>
                <div id="hero-contact-me-button">
                    <p>If you really Like My work </p>
                    <a href="#contact-section">Contact Me</a>
                </div>
            </div>
            <div id="profile-pic-widget">
                <img src="/src/assets/pic.jpg" alt="Profile pic" />
            </div>
        </div>

                </main>
        </section>

    )
}