import { GoProjectSymlink } from "react-icons/go";
import About from "./Components/About/About";
import Experience from "./Components/Experience/Experience";
import Home from "./Components/Navbar/Home/Home";
import Navbar from "./Components/Navbar/Navbar";
import Project from "./Components/Projects/Project";
import Footer from "./Components/Footer.jsx/Footer";

function App() {
  return (
    <div className="bg-[#171d32] h-auto w-full overflow-hidden">
      <Navbar />
      <Home />
      <About />
      <section id="Experience" className="mt-10 md:mt-16">
        <Experience />
      </section>
      <section id="Projects" className="mt-8 md:mt-12">
        <Project />
      </section>
      <Footer />
    </div>
  );
}

export default App;

