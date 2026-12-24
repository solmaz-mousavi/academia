import { PageTitle } from "@/components/modules/titles";
import ContactTitle from "@/components/templates/contact/ContactTitle";

function Contact() {
  return (
    <div className="w-full h-screen">
      <PageTitle title="Contact Us" className="h-full">
        <ContactTitle />
      </PageTitle>
    </div>
  );
}

export default Contact;
