import {use, useState} from "react";
import {ThemeContext} from "../../context/ThemeProvider";
import {Moon, Sun, Menu, X} from "lucide-react";
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const {theme, toggleTheme} = use(ThemeContext);

  const navLinks = [
    {label: "Home", target: "hero"},
    {label: "Work", target: "projects"},
    {label: "Skills", target: "skills"},
    {label: "Testimonials", target: "recommendations"},
    {label: "Contact", target: "contact"},
  ];

  return (
    <nav className="bg-white dark:bg-gray-900 dark:text-white shadow-md fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto p-6 flex justify-between items-center">
        <h1 className="text-xl font-bold">
          Amir<span className="text-blue-600 dark:text-blue-400">Hossein</span>
        </h1>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map(({label, target}) => (
            <a
              key={label}
              href={`#${target}`}
              className="transition hover:text-blue-500"
            >
              {label}
            </a>
          ))}

          <button onClick={toggleTheme}>
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <button
          className="md:hidden cursor-pointer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div className="md:hidden flex flex-col items-start px-6 pb-4 space-y-4">
          {navLinks.map(({label, target}) => (
            <a
              key={label}
              href={`#${target}`}
              className="transition hover:text-blue-500"
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}

          <button onClick={() => toggleTheme()}>
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
