import { useState } from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle'; // adjust path as needed
import kamlesh from '../images/kamlesh1.png';

const Navbar = () => {

     const [isOpen, setIsOpen] = useState(false);

      const toggleMenu = () => {
	      setIsOpen(!isOpen);
   };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50">
      <div className="max-w-8xl mx-auto px-4 py-4 flex justify-between items-center bg-gray-900 dark:bg-gray-200">

        {/* Logo - Left */}
        <div className="flex items-center">
        
            <img src={kamlesh} alt= "logo" className="h-10 w-20" />
        </div>

        {/* Menu - Right */}
        <div className="hidden md:flex items-center space-x-6 text-gray-200 dark:text-gray-900">
          <Link to="/" className="hover:text-rose-500">Home</Link>
          <Link to="/about" className="hover:text-rose-500">About</Link>
          <Link to="/projects" className="hover:text-rose-500">Projects</Link>
          <Link to="/contact" className="hover:text-rose-500">Contact</Link>
          <Link to="/education" className="hover:text-rose-500">Education</Link>
          <Link to="/experience" className="hover:text-rose-500">Experience</Link>
          <Link to="/knownTechnologies" className="hover:text-rose-500">Skills</Link>
          <ThemeToggle />
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <label htmlFor="menu-toggle" className="cursor-pointer"  onClick={toggleMenu}>
            <svg className="fill-current w-6 h-6 text-gray-600 dark:text-gray"   xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <title>menu</title>
              <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z"></path>
            </svg>
          </label>
        </div>
      </div>

      {/* You can add mobile nav dropdown here later */}
       {isOpen && (
	          <div className="md:hidden bg-white dark:bg-gray-800 py-2 w-[50%] absolute top-16 right-0 shadow-lg">
	            <Link to="/" className="block px-4 py-2 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700" onClick={toggleMenu}>Home</Link>
	            <Link to="/about" className="block px-4 py-2 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700" onClick={toggleMenu}>About</Link>
	            <Link to="/projects" className="block px-4 py-2 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700" onClick={toggleMenu}>Projects</Link>
	            <Link to="/contact" className="block px-4 py-2 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700" onClick={toggleMenu}>Contact</Link>
	            <Link to="/education" className="block px-4 py-2 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700" onClick={toggleMenu}>Education</Link>
	            <Link to="/experience" className="block px-4 py-2 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700" onClick={toggleMenu}>Experience</Link>
	            <Link to="/knownTechnologies" className="block px-4 py-2 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700" onClick={toggleMenu}>Skills</Link>
	            <div className="px-4 py-2"><ThemeToggle /></div>
	          </div>
	        )}
    </nav>
  );
};

export default Navbar;
