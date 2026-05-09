const labelClass = [
  "block",
  "mb-2",
  "text-sm",
  "font-medium",
  "text-gray-800",
  "dark:text-gray-200",
].join(" ");

const inputClass = [
  "w-full",
  "px-4",
  "py-2",
  "border",
  "rounded-lg",
  "bg-white",
  "dark:bg-gray-800",
  "border-gray-300",
  "dark:border-gray-700",
  "text-gray-800",
  "dark:text-white",
  "focus:outline-none",
  "focus:ring-2",
  "focus:ring",
  "focus:border-blue-500",
].join(" ");
function ContactForm() {
  return (
    <form className="max-w-3xl mx-auto text-left grid gris-cols-1 gap-6">
      <div>
        <label className={labelClass} htmlFor="name">
          Name
        </label>
        <input
          className={inputClass}
          type="text"
          id="name"
          placeholder="Enter Your Name..."
        />
      </div>
      <div>
        <label className={labelClass} htmlFor="email">
          Email
        </label>
        <input
          className={inputClass}
          type="email"
          id="email"
          placeholder="Enter Your Email..."
        />
      </div>
      <div>
        <label className={labelClass} htmlFor="message">
          Message
        </label>
        <textarea
          className={inputClass}
          id="message"
          rows={5}
          placeholder="Enter Your Email..."
        ></textarea>
      </div>
      <button
        type="submit"
        className="block w-full sm:w-fit px-6 py-2 border border-blue-500 text-blue-500 cursor-pointer transitio rounded hover:bg-blue-500 hover:text-white"
      >
        Send Message
      </button>
    </form>
  );
}

export default ContactForm;
