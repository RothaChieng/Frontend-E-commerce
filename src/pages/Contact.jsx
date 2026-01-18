import { useState } from "react";
import "../styles/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Message sent!");
  };

  return (
    <div className="contact-wrapper">
      <div className="contact-card">
        <h2>Contact us</h2>

        <form onSubmit={handleSubmit}>
          <label>
            Name <span>*</span>
          </label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            required
            onChange={handleChange}
          />

          <label>
            Phone <span>*</span>
          </label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            required
            onChange={handleChange}
          />

          <label>
            Message <span>*</span>
          </label>
          <textarea
            name="message"
            placeholder="Type your message here..."
            rows={6}
            required
            onChange={handleChange}
          ></textarea>

          <button type="submit" className="submit-btn">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
