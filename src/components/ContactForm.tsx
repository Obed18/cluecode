import React, { useEffect } from "react";

const VismeContactForm: React.FC = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://static-bundles.visme.co/forms/vismeforms-embed.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div
      className="visme_d contact-form-light"
      data-title="Blog Contact Form"
      data-url="dwoy8wqk-blog-contact-form"
      data-domain="forms"
      data-full-page="True"
      data-form-id="169292"
      data-theme="light"
      style={{
        backgroundColor: "#ffffff",
        color: "#111827",
        minHeight: "100%",
      }}
    ></div>
  );
};

export default VismeContactForm;
