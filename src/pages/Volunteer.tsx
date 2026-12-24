import React, { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import {
  HeartHandshake,
  Mail,
  MessageSquare,
  Phone,
  Send,
  User,
  Users,
} from "lucide-react";
import Navbar from "../components/Navbar";
import "../styles/Volunteer.css";

interface VolunteerFormState {
  fullName: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

const initialFormState: VolunteerFormState = {
  fullName: "",
  email: "",
  phone: "",
  interest: "",
  message: "",
};

const Volunteer: React.FC = () => {
  const [formData, setFormData] = useState<VolunteerFormState>(initialFormState);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const updateField = (field: keyof VolunteerFormState, value: string) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const existingApplications = localStorage.getItem("cluecode-volunteer-applications");
    const applications = existingApplications ? JSON.parse(existingApplications) : [];
    applications.push({
      ...formData,
      submittedAt: new Date().toISOString(),
    });
    localStorage.setItem("cluecode-volunteer-applications", JSON.stringify(applications));

    setFormData(initialFormState);
    setIsSubmitted(true);
  };

  return (
    <div className="volunteer-page">
      <Navbar />

      <main>
        <section className="volunteer-hero">
          <motion.div
            className="volunteer-hero-content"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="volunteer-kicker">
              <HeartHandshake size={18} aria-hidden="true" />
              <span>CLICK for Education</span>
            </div>
            <h1>Join the ClueCode Outreach Team</h1>
            <p>
              Volunteer with the ClueCode Learning Initiative for Community
              Knowledge and help bring practical educational support to schools
              and learners in underserved communities.
            </p>
          </motion.div>
        </section>

        <section className="volunteer-section" aria-labelledby="volunteer-form-title">
          <motion.div
            className="volunteer-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Users size={34} aria-hidden="true" />
            <h2>Support the mission on the ground</h2>
            <p>
              The CLICK for Education initiative depends on people who can teach,
              organize, document, mobilize, and help resource outreach events.
              Tell us where you would like to serve and our team will follow up.
            </p>
          </motion.div>

          <motion.form
            className="volunteer-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 id="volunteer-form-title">Volunteer Registration</h2>

            <label className="volunteer-field" htmlFor="volunteer-name">
              <User size={18} aria-hidden="true" />
              <input
                id="volunteer-name"
                type="text"
                placeholder="Full name"
                value={formData.fullName}
                onChange={(event) => updateField("fullName", event.target.value)}
                autoComplete="name"
                required
              />
            </label>

            <label className="volunteer-field" htmlFor="volunteer-email">
              <Mail size={18} aria-hidden="true" />
              <input
                id="volunteer-email"
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(event) => updateField("email", event.target.value)}
                autoComplete="email"
                required
              />
            </label>

            <label className="volunteer-field" htmlFor="volunteer-phone">
              <Phone size={18} aria-hidden="true" />
              <input
                id="volunteer-phone"
                type="tel"
                placeholder="Phone number"
                value={formData.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                autoComplete="tel"
                required
              />
            </label>

            <label className="volunteer-field volunteer-select" htmlFor="volunteer-interest">
              <HeartHandshake size={18} aria-hidden="true" />
              <select
                id="volunteer-interest"
                value={formData.interest}
                onChange={(event) => updateField("interest", event.target.value)}
                required
              >
                <option value="">Area of interest</option>
                <option value="Teaching Support">Teaching Support</option>
                <option value="Logistics">Logistics</option>
                <option value="Donations">Donations</option>
                <option value="Media & Photography">Media & Photography</option>
                <option value="Community Outreach">Community Outreach</option>
              </select>
            </label>

            <label className="volunteer-field volunteer-message" htmlFor="volunteer-message">
              <MessageSquare size={18} aria-hidden="true" />
              <textarea
                id="volunteer-message"
                placeholder="Message"
                value={formData.message}
                onChange={(event) => updateField("message", event.target.value)}
                rows={5}
                required
              />
            </label>

            <button type="submit" className="volunteer-submit">
              Submit Application
              <Send size={18} aria-hidden="true" />
            </button>

            {isSubmitted && (
              <p className="volunteer-success" role="status">
                Thank you for signing up. The ClueCode team will contact you soon.
              </p>
            )}
          </motion.form>
        </section>
      </main>
    </div>
  );
};

export default Volunteer;
