import React from "react";
import "../styles/PartnerForm.css";

const PartnerForm: React.FC = () => {
  return (
    <div className="partner-wrapper">
      <form className="partner-form">
        <h2 className="heading">Become a Partner today!</h2>

        {/* Organization Name */}
        <div className="field">
          <input
            type="text"
            placeholder="Organization Name"
            className="input-field"
            required
          />
        </div>

        {/* Contact Person */}
        <div className="field">
          <input
            type="text"
            placeholder="Full Name (Contact Person)"
            className="input-field"
            required
          />
        </div>

        {/* Email */}
        <div className="field">
          <input
            type="email"
            placeholder="Email Address"
            className="input-field"
            required
          />
        </div>

        {/* Phone */}
        <div className="field">
          <input
            type="tel"
            placeholder="Phone Number"
            className="input-field"
            required
          />
        </div>

        {/* Website */}
        <div className="field">
          <input
            type="url"
            placeholder="Website (optional)"
            className="input-field"
          />
        </div>

        {/* Partnership Type */}
        <div className="field">
          <select className="input-field" required>
            <option value="">Select Partnership Type</option>
            <option>Technology Partner</option>
            <option>Funding Partner</option>
            <option>NGO / CSR Partner</option>
            <option>Educational Partner</option>
            <option>Other</option>
          </select>
        </div>

        {/* Industry */}
        <div className="field">
          <input
            type="text"
            placeholder="Industry / Sector"
            className="input-field"
          />
        </div>

        {/* Message */}
        <div className="field textarea">
          <textarea
            placeholder="Tell us about your organization and partnership goals..."
            className="input-field"
            rows={4}
            required
          ></textarea>
        </div>

        {/* Submit */}
        <div className="btn">
          <button type="submit" className="button-primary">
            Submit Application
          </button>
        </div>
      </form>
    </div>
  );
};

export default PartnerForm;