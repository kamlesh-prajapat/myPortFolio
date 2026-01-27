import { useEffect } from 'react';
import { Link } from 'react-router-dom';

import Typed from 'typed.js';
import About from './About';
import Contact from './Contects';
import Education from './Education';
import Experience from './Experience';
import Skills from './KnownTechnologies';
import Projects from './Projects';
import kamlesh from '../images/kamlesh.jpg';

const Home = () => {
  useEffect(() => {
    const typed = new Typed('.typing', {
      strings: ['Mern Stack Developer', 'Java FullStack Developer,', 'Frontend Developer,', 'Backend Developer,'],
      typeSpeed: 100,
      backSpeed: 60,
      loop: true,
    });

    return () => typed.destroy(); // Cleanup on unmount
  }, []);

  return (
    <div>    
    <div className="w-full h-full min-h-screen">
     

      <div className="h-full w-full mx-auto relative top-12 pb-20 xl:px-16 px-8 flex md:flex-row flex-col gap-4 justify-center items-center pt-8">
        <div className="w-[80%] relative">
          {/* <img className="shadow-2xl shadow-rose-600 animate-[spin_12s_linear_infinite] absolute left-0 right-0 rounded-full lg:max-w-[70%] max-w-[60%] mx-auto"
            src={kamlesh} alt="My Image" /> */}
          <img className="relative z-10 rounded-full lg:max-w-[70%] max-w-[60%] mx-auto outline outline-[.7rem] outline-offset-[.1rem] outline-rose-400/30"
            src={kamlesh} alt="My Image" />
        </div>

        <div className="w-full flex flex-col justify-center gap-4 md:text-left text-center text-gray dark:text-white-800 md:mt-0 sm:mt-8 mt-4">
          <h1 className="md:text-4xl sm:text-3xl text-2xl font-semibold font-serif">Hello, My name is Kamlesh Prajapat</h1>
          <h3 className="capitalize text-rose-400">
            I'm <span className="typing text-green-500 dark:text-green-700"></span>
          </h3>
          <p>
            Experienced full-stack developer with 1+ years of expertise in MERN Stack, JAVA FullStack, SQL, experience.
          </p>
          <div className="sm:mt-4 mt-2">
            <Link to="/contact" className="px-6 py-2 bg-rose-500 text-white rounded-sm">Get In Touch</Link>
          </div>
        </div>
      </div>
    </div>

   
           <About/>
           <Education/>
           <Experience/>
           <Projects/>
           <Skills/>
           <Contact/>
    </div>

  );
};

export default Home;
