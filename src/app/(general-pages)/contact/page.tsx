import PageTitle from "@/components/modules/titles/pageTitle";
import ContactForm from "@/components/templates/forms/contactForm";
import React from "react";

function Contact() {
  return (
    <>
      <PageTitle title="Contact Us" />
      <div className="bg-background flex justify-center items-center py-10">
        <div data-aos="fade" data-aos-easing="ease" data-aos-duration="700" className="w-full md:w-150">
          <ContactForm />
        </div>
      </div>
    </>
  );
}

export default Contact;
