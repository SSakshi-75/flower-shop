import React from "react";
import ContactHero from "./ContactHero";
import ContactInfoCards from "./ContactInfoCards";
import ContactFormSection from "./ContactFormSection";
import ContactFAQ from "./ContactFAQ";
import ContactCTA from "./ContactCTA";

const Contact = () => {
  return (
    <>
      <ContactHero />
      <ContactInfoCards />
      <ContactFormSection />
      <ContactFAQ />
      <ContactCTA />
    </>
  );
};

export default Contact;