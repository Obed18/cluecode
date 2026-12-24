import React, { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import "../styles/Contact.css";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xljnppdg";

const Contact: React.FC = () => {
  const [searchParams] = useSearchParams();
  const selectedService = searchParams.get("service") || "";
  const selectedInquiry = searchParams.get("inquiry") || "";
  const selectedMessage = searchParams.get("message") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    tel: "",
    inquiry: selectedInquiry || (selectedService ? "Hire Us" : "General Inquiry"),
    message:
      selectedMessage ||
      (selectedService
        ? `I would like to request a quote for ${selectedService}.`
        : ""),
  });
  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmissionStatus("submitting");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          _subject: "New ClueCode contact inquiry",
          name: formData.name,
          email: formData.email,
          phone: formData.tel,
          inquiry: formData.inquiry,
          selectedService: selectedService || undefined,
          message: formData.message,
        }),
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setSubmissionStatus("success");
      setFormData({
        name: "",
        email: "",
        tel: "",
        inquiry: selectedInquiry || "General Inquiry",
        message: selectedMessage || "",
      });
    } catch {
      setSubmissionStatus("error");
    }
  };

  return (
    <section id="contact" className="contact-section light-mode">
      <div className="contact-container">
        <div className="contact-header">
          <h2>Get In Touch</h2>
          <p>Let's collaborate to create impact together</p>
        </div>

        <div className="contact-grid">
          {/* Contact Information */}
          <div className="contact-info">
            <h3>Contact Information</h3>

            <div className="contact-details">
              <div className="contact-item">
                <div className="icon-wrapper teal">
                  <Mail className="icon" />
                </div>
                <div>
                  <div className="label">Email</div>
                  <div className="value">info@cluecode.org</div>
                </div>
              </div>

              <div className="contact-item">
                <div className="icon-wrapper green">
                  <Phone className="icon" />
                </div>
                <div>
                  <div className="label">Phone</div>
                  <div className="value">+233 50 964 3774</div>
                </div>
              </div>

              <div className="contact-item">
                <div className="icon-wrapper yellow">
                  <MapPin className="icon" />
                </div>
                <div>
                  <div className="label">Location</div>
                  <div className="value">Accra, Ghana</div>
                </div>
              </div>
            </div>

            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127067.15513183!2d-0.2664!3d5.6037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9084b2b7a773%3A0xbed14ed8650e2dd3!2sAccra%2C%20Ghana!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Accra Map"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-wrapper">
            <form
              action={FORMSPREE_ENDPOINT}
              method="POST"
              onSubmit={handleSubmit}
              className="contact-form"
            >
              {selectedService && (
                <div className="form-group">
                  <label htmlFor="selected-service">Selected Service</label>
                  <input
                    id="selected-service"
                    name="selectedService"
                    type="text"
                    value={selectedService}
                    readOnly
                  />
                </div>
              )}

              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                    name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                    name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="tel">Phone Number</label>
                <input
                  id="tel"
                    name="phone"
                  type="tel"
                  required
                  value={formData.tel}
                  onChange={(e) =>
                    setFormData({ ...formData, tel: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="inquiry">Inquiry Type</label>
                <select
                  id="inquiry"
                  name="inquiry"
                  disabled={Boolean(selectedInquiry)}
                  value={formData.inquiry}
                  onChange={(e) =>
                    setFormData({ ...formData, inquiry: e.target.value })
                  }
                >
                  <option>General Inquiry</option>
                  <option>Partner with Us</option>
                  <option>Join Program</option>
                  <option>Hire Us</option>
                  <option>Join workshop</option>
                  <option>Support Us</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                    name="message"
                  rows={5}
                  required
                    disabled={Boolean(selectedMessage)}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                ></textarea>
              </div>

              <button
                type="submit"
                className="submit-btn"
                disabled={submissionStatus === "submitting"}
              >
                {submissionStatus === "submitting"
                  ? "Sending..."
                  : submissionStatus === "success"
                    ? "Message Sent!"
                    : "Send Message"}
                <Send className="send-icon" />
              </button>

              {submissionStatus === "error" && (
                <p className="form-status error" role="alert">
                  We could not send your message. Please try again.
                </p>
              )}

              {submissionStatus === "success" && (
                <p className="form-status success" role="status">
                  Thanks for reaching out. We&apos;ll get back to you soon.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
