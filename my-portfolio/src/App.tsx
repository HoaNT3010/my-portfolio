// import { LiaHandPeace } from "react-icons/lia";

import { Navbar } from "./components/navigation/Navbar";
import { MainLayout } from "./layouts/MainLayout";
import { About } from "./sections/About";
import { Certificates } from "./sections/Certificates";
import { Contact } from "./sections/Contact";
import { Education } from "./sections/Education";
import { Experience } from "./sections/Experience";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";

function App() {
  return (
    <MainLayout>
      <Navbar />

      <Hero />

      <About />

      <Skills />

      <Projects />

      <Experience />

      <Certificates />

      <Education />

      <Contact />

      <Footer />
    </MainLayout>
  );
}

export default App;
