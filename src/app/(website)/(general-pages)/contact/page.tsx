import ContactForm from "@/components/templates/forms/contactForm";

function Contact() {
  return (
    <div className="student-background flex flex-col justify-center items-center bg-fixed h-screen">
      <div
        data-aos="fade"
        data-aos-easing="ease"
        data-aos-duration="700"
        className="w-100"
      >
        <ContactForm />
      </div>
    </div>
  );
}

export default Contact;
