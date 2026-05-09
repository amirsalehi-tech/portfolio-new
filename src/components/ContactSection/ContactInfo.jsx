import {Phone} from "lucide-react";
import {MdEmail} from "react-icons/md";

function ContactInfo() {
  return (
    <>
      <h3 className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-12">
        Contact Me
      </h3>
      <div className="mb-8">
        <div className="flex items-center gap-2 justify-center">
          <Phone size={20} color="blue" />
          <p className="text-gray-700 dark:text-gray-300 text-lg">
            09038348403
          </p>
        </div>

        <div className="flex items-center gap-2 justify-center mt-4">
          <MdEmail size={20} color="blue" />
          <p className="text-gray-700 dark:text-gray-300 text-lg">
            amiamirsalehi@gmail.com
          </p>
        </div>
      </div>
    </>
  );
}

export default ContactInfo;
