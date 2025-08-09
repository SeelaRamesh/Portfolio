import "./CSS/ContactMe.css"

export default function ContactMe() {
    return (
        <section id="contact-section">
            <form action="#">
                <h1>CONTACT ME</h1>
                <label for="name">Name</label>
                <input type="text" id="name" placeholder="your full name" />
                <label for="email">Email</label>
                <input type="text" id="email" placeholder="yourname@gmail.com" />
                <label for="message">Message</label>
                <textarea name="message" id="message" cols="20" rows="5"
                    placeholder="Write your query here."></textarea>
                <button >Send Message</button>
            </form>

            <div id="working-domains">
                <p>SOCIAL LINKS</p>
                <a href="http://www.youtube.com/@Codingfataka" target="_blank">Youtube</a>
                <a href="#">Instagram</a>
                <a href="#">Twitter</a>
                <a href="http://www.codingfataka.blogspot.com/p/home.html">Website</a>
                <a href="http://www.linkedin.com/in/seela-ramesh" target="_blank">Linkedin</a>

            </div>

        </section>
    )
}