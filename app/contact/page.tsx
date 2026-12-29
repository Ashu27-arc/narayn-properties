"use client";
import { useState } from "react";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section className="contact-page container">
      <div className="contact-intro">
        <div className="eyebrow">
          <span /> WE’RE HERE TO HELP
        </div>
        <h1>
          Let’s talk about
          <br />
          <em>what’s next.</em>
        </h1>
        <p>
          Tell us a little about what you’re looking for. A member of our team
          will be in touch.
        </p>
        <div className="contact-details">
          <div>
            <Mail />{" "}
            <a href="mailto:hello@narayanproperties.in">
              hello@narayanproperties.in
            </a>
          </div>
          <div>
            <Phone />{" "}
            <a href="tel:+917015267774">+91 7015267774</a>
          </div>
          <div>
            <MapPin /> <span>Faridabad, Haryana, India</span>
          </div>
        </div>
      </div>
      <form
        className="contact-form"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        <h2>Start a conversation</h2>
        <div className="form-row">
          <label>
            Your name
            <input required placeholder="Full name" />
          </label>
          <label>
            Email address
            <input type="email" required placeholder="you@example.com" />
          </label>
        </div>
        <div className="form-row">
          <label>
            Phone number
            <input type="tel" placeholder="+91" />
          </label>
          <label>
            I’m interested in
            <select>
              {/* <option>Buying a property</option>
              <option>Renting a property</option> */}
              <option>Commercial property</option>
              <option>Selling a property</option>
              <option>Other</option>
            </select>
          </label>
        </div>
        <label>
          How can we help?
          <textarea
            rows={5}
            placeholder="Share a few details about your requirements..."
          />
        </label>
        <button className="button button-dark" type="submit">
          Send enquiry <ArrowUpRight size={16} />
        </button>
        {sent && (
          <p className="success-message">
            Thank you! This demo form is ready to connect to your backend.
          </p>
        )}
        <small>
          By submitting, you agree to be contacted by Narayan Properties.
        </small>
      </form>
    </section>
  );
}
