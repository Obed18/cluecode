import React from "react";
import "../styles/PartnerForm.css";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/myejnnke";

const PartnerForm: React.FC = () => {
  const [submissionStatus, setSubmissionStatus] = React.useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmissionStatus("submitting");

    const form = event.currentTarget;
    const formData: Record<string, string> = {};
    new FormData(form).forEach((value, key) => {
      if (typeof value === "string") {
        formData[key] = value;
      }
    });

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          _subject: "New ClueCode partnership application",
          ...formData,
        }),
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      form.reset();
      setSubmissionStatus("success");
    } catch {
      setSubmissionStatus("error");
    }
  };

  return (
    <div className="partner-wrapper">
      <form
        className="partner-form"
        action={FORMSPREE_ENDPOINT}
        method="POST"
        onSubmit={handleSubmit}
      >
        <h2 className="heading">Become a Partner today!</h2>

        {/* Organization Name */}
        <div className="field">
          <input
            type="text"
            name="organizationName"
            placeholder="Organization Name"
            className="input-field"
            required
          />
        </div>

        {/* Contact Person */}
        <div className="field">
          <input
            type="text"
            name="contactPerson"
            placeholder="Full Name (Contact Person)"
            className="input-field"
            required
          />
        </div>

        {/* Email */}
        <div className="field">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            className="input-field"
            required
          />
        </div>

        {/* Phone */}
        <div className="field">
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            className="input-field"
            required
          />
        </div>

        {/* Website */}
        <div className="field">
          <input
            type="url"
            name="website"
            placeholder="Website (optional)"
            className="input-field"
          />
        </div>

        {/* Partnership Type */}
        <div className="field">
          <select className="input-field" name="partnershipType" required>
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
            name="industry"
            placeholder="Industry / Sector"
            className="input-field"
          />
        </div>

        {/* Message */}
        <div className="field textarea">
          <textarea
            placeholder="Tell us about your organization and partnership goals..."
            className="input-field"
            name="message"
            rows={4}
            required
          ></textarea>
        </div>

        {/* Submit */}
        <div className="btn">
          <button
            type="submit"
            className="button-primary"
            disabled={submissionStatus === "submitting"}
          >
            {submissionStatus === "submitting"
              ? "Submitting..."
              : "Submit Application"}
          </button>
        </div>

        {submissionStatus === "success" && (
          <p className="partner-form-status success" role="status">
            Thanks for reaching out. We&apos;ll review your application soon.
          </p>
        )}

        {submissionStatus === "error" && (
          <p className="partner-form-status error" role="alert">
            We could not submit your application. Please try again.
          </p>
        )}
      </form>
    </div>
  );
};

export default PartnerForm;
