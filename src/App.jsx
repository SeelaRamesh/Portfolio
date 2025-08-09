import { useState } from 'react'
import Hero from './Hero'
import {createRoot} from "react-dom/client"
import About from './AboutMe';
import Projects from './Projects';
import ContactMe from './ContactMe';
import Footer from './Footer';

const root=createRoot(document.getElementById("root"));
root.render(
    <>
    <Hero />
    <About />
    <Projects />
    <ContactMe />
    <Footer />
    
    </>
)







