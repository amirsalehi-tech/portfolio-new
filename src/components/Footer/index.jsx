import {Copyright} from "lucide-react";

const navLinks = [
  {label: "Home", target: "hero"},
  {label: "Work", target: "projects"},
  {label: "Skills", target: "skills"},
  {label: "Testimonials", target: "recommendations"},
  {label: "Contact", target: "contact"},
];
const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 px-6 py-8 text-center">
      {/* Logo and navigation Links */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-xl font-bold text-gray-800 dark:text-white">
          Amir<span className="text-blue-500"> Hossein</span>
        </div>

        {/* Navigation Links */}
        <div className="flex gap-6 flex-wrap justify-center items-center">
          {navLinks.map(({label, target}) => (
            <a className="transition hover:text-blue-500" href={`#${target}`}>
              {label}
            </a>
          ))}
        </div>
      </div>

      {/* Divider */}
      <hr className="my-6 border border-gray-300 dark:border-gray-700" />

      {/* copyright */}
      <div className="flex items-center justify-center gap-1">
        <Copyright size={16} />
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {new Date().getFullYear()} Amir Salehi. All rights reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
