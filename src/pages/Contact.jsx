import { useState } from 'react';

import {
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';

import './Contact.css';

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  subject: 'General Inquiry',
  message: '',
};

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [emailNotice, setEmailNotice] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setEmailNotice(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `MGP Investments - ${formData.subject}`
    );

    const body = encodeURIComponent(
      `Hello MGP Investments,

Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Phone: ${formData.phone || 'Not provided'}
Subject: ${formData.subject}

Message:
${formData.message}`
    );

    window.location.href =
      `mailto:info@mgpinvestments.co.ls?subject=${subject}&body=${body}`;

    setEmailNotice(true);
  };

  return (
    <main className="contact-page">

      {/* INTRODUCTION */}

      <section className="contact-intro">

        <div className="contact-intro-inner">

          <div className="contact-breadcrumb">
            <span>MGP INVESTMENTS</span>
            <span>/</span>
            <span>GET IN TOUCH</span>
          </div>

          <div className="contact-intro-layout">

            <div className="contact-intro-copy">

              <span className="contact-overline">
                LET'S START A CONVERSATION
              </span>

              <h1>
                Let's
                <br />
                <span>Connect.</span>
              </h1>

              <p>
                Have questions about our projects or investment
                opportunities? We'd love to hear from you.
              </p>

              <a
                href="#contact-form"
                className="contact-intro-link"
              >
                Send us an enquiry
                <ArrowUpRight size={17} />
              </a>

            </div>


            {/* ARCHITECTURAL VISUAL */}

            <div
              className="contact-intro-visual"
              aria-label="An architectural composition representing the beginning of a property conversation."
              role="img"
            >

              <div className="contact-visual-label">
                <span>PROPERTY & INVESTMENT ENQUIRIES</span>
                <span>MASERU, LS</span>
              </div>

              <div className="contact-visual-architecture">

                <div className="contact-visual-back" />

                <div className="contact-visual-arch">
                  <div className="contact-visual-arch-inner" />
                </div>

                <div className="contact-visual-block" />

                <div className="contact-visual-line" />

                <div className="contact-visual-orbit" />

              </div>

              <div className="contact-visual-caption">
                <span>MGP</span>

                <div className="contact-visual-caption-copy">
                  <strong>LET'S DISCUSS WHAT'S NEXT</strong>
                  <small>
                    Every project begins with a conversation.
                  </small>
                </div>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* CONTACT CONTENT */}

      <section className="contact-content">

        <div className="contact-content-inner">


          {/* CONTACT INFORMATION */}

          <aside className="contact-information">

            <div className="contact-information-top">

              <span className="contact-overline">
                CONTACT INFORMATION
              </span>

              <h2>
                We'd be
                <br />
                happy to
                <br />
                <span>hear from you.</span>
              </h2>

              <p>
                Reach out to our team through any of the
                channels below.
              </p>

            </div>


            <div className="contact-details">

              <div className="contact-detail">

                <div className="contact-detail-icon">
                  <MapPin size={18} strokeWidth={1.6} />
                </div>

                <div>
                  <h3>Office Location</h3>

                  <p>
                    Green City, Kofi Annan Road
                    <br />
                    Ha Pena-pena, Ha Abia
                    <br />
                    Maseru, Lesotho
                  </p>
                </div>

              </div>


              <div className="contact-detail">

                <div className="contact-detail-icon">
                  <Phone size={18} strokeWidth={1.6} />
                </div>

                <div>
                  <h3>Phone</h3>

                  <a href="tel:+26667833015">
                    +266 6783 3015
                  </a>
                </div>

              </div>


              <div className="contact-detail">

                <div className="contact-detail-icon">
                  <Mail size={18} strokeWidth={1.6} />
                </div>

                <div>
                  <h3>Email</h3>

                  <a href="mailto:info@mgpinvestments.co.ls">
                    info@mgpinvestments.co.ls
                  </a>
                </div>

              </div>


              <div className="contact-detail">

                <div className="contact-detail-icon">
                  <Clock3 size={18} strokeWidth={1.6} />
                </div>

                <div>
                  <h3>Business Hours</h3>

                  <p>
                    Monday – Friday: 8:00 AM – 5:00 PM
                    <br />
                    Saturday: 9:00 AM – 1:00 PM
                  </p>
                </div>

              </div>

            </div>


            <div className="contact-information-footer">
              <span>MGP INVESTMENTS</span>
              <span>MASERU, LESOTHO</span>
            </div>

          </aside>


          {/* ENQUIRY FORM */}

          <div className="contact-form-card" id="contact-form">

            <div className="contact-form-heading">

              <div>
                <span className="contact-overline">
                  SEND US A MESSAGE
                </span>

                <h2>How can we help?</h2>

                <p>
                  A few details will help us understand what
                  you're looking for and how we can assist.
                </p>
              </div>

              <div className="contact-form-mark" aria-hidden="true">
                <ArrowUpRight size={23} />
              </div>

            </div>


            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              <div className="contact-form-row">

                <div className="contact-field">
                  <label htmlFor="firstName">
                    First Name
                  </label>

                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={handleChange}
                    autoComplete="given-name"
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="lastName">
                    Last Name
                  </label>

                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={handleChange}
                    autoComplete="family-name"
                    required
                  />
                </div>

              </div>


              <div className="contact-form-row">

                <div className="contact-field">
                  <label htmlFor="email">
                    Email Address <span>*</span>
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="phone">
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+266 1234 5678"
                    value={formData.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                  />
                </div>

              </div>


              <div className="contact-field">
                <label htmlFor="subject">
                  What would you like to discuss?
                </label>

                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                >
                  <option value="General Inquiry">
                    General Inquiry
                  </option>

                  <option value="Investment Opportunity">
                    Investment Opportunity
                  </option>

                  <option value="Property Development">
                    Property Development
                  </option>

                  <option value="Project Enquiry">
                    Project Enquiry
                  </option>

                  <option value="Partnership">
                    Partnership
                  </option>

                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>


              <div className="contact-field">
                <label htmlFor="message">
                  Tell us a little more <span>*</span>
                </label>

                <textarea
                  id="message"
                  name="message"
                  placeholder="Share a little about your enquiry, idea or project..."
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  required
                />
              </div>


              <div className="contact-form-footer">

                <p>
                  Fields marked with * are required.
                </p>

                <button
                  type="submit"
                  className="contact-submit-button"
                >
                  Send Message
                  <ArrowUpRight size={18} />
                </button>

              </div>


              {emailNotice && (
                <p className="contact-email-notice" role="status">
                  Your email application should open with your
                  enquiry prepared. Please send it to complete
                  your submission.
                </p>
              )}

            </form>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Contact;