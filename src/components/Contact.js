import React from 'react';

function Contact({ email, phone }) {
  return (
    <section className="cv-contact">
      <h3>Contact</h3>
      <p>Email: {email || "Dharanimouli53460@gmail.com"}</p>
      <p>Phone: {phone || "9585845324"}</p>
    </section>
  );
}

export default Contact;
