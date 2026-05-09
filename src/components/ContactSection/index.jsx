import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

const ContactSection = () => {
  return (
    <section className="min-h-screen py-20 px-4 text-center bg-white dark:bg-gray-900">
      {/* Contact Info */}
      <ContactInfo />

      {/* contact form */}
      <ContactForm />
    </section>
  );
};

export default ContactSection;
