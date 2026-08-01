import React from 'react';
import { ContactForm } from '../components/home/ContactForm';
import { FAQAccordion } from '../components/home/FAQAccordion';

export const ContactPage: React.FC = () => {
  return (
    <div className="pt-28">
      <ContactForm />
      <FAQAccordion />
    </div>
  );
};
