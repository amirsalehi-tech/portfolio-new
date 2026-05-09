import {FaReact} from "react-icons/fa";
import {RiNextjsLine} from "react-icons/ri";

function Hero() {
  return (
    <section className="min-h-screen pt-24 flex flex-col md:flex-row justify-between items-center dark:bg-gray-900  md:px-20 py-10">
      {/* Left Side: Text */}
      <div className="max-w-lg space-y-4">
        <p className="text-lg">👋 Hello, I am</p>
        <h1 className="text-4xl md:text-6xl font-bold text-blue-600 dark:text-blue-400">
          Amirhossein
        </h1>
        <p className="text-gray-600 dark:text-gray-300 text-xl">
          Web Developer / React
        </p>
        <div className="flex gap-4">
          <a
            href="#contact"
            className="bg-blue-500 text-white rounded px-4 py-2 transition hover:bg-blue-600"
          >
            Let's Connect
          </a>

          <a
            href="#cv"
            className="border border-blue-500 rounded px-4 py-2 text-blue-500 hover:bg-blue-500 hover:text-white transition"
          >
            Download CV
          </a>
        </div>
      </div>

      {/* Right Side: Image + Icons */}

      <div className="mt-10 md:mt-0 relative">
        <img
          src="/images/amir.jpeg"
          alt="profile"
          className="rounded-full shadow-lg"
          width={300}
          height={300}
        />

        <div className="absolute -top-5 -right-5 bg-white dark:bg-gray-700 p-2 rounded-full shadow-md">
          {/* <img src="/images/react.png" alt="react" className="w-8 h-8" /> */}
          <FaReact className="w-8 h-8 text-blue-500" />
        </div>
        <div className="absolute -bottom-5 -left-5 bg-white dark:bg-gray-700 p-2 rounded-full shadow-md">
          {/* <img src="/images/next.png" alt="next" className="w-8 h-8" /> */}
          <RiNextjsLine className="w-8 h-8 text-gray-800 dark:text-white" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
