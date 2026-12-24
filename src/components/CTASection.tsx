import React from "react";
import { ArrowUpRight, Handshake, Heart, Users, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import "../styles/CTASection.css";

interface CTAItem {
  icon: React.ElementType;
  title: string;
  description: string;
  inquiry: string;
}

const ctas: CTAItem[] = [
  { icon: Users, title: "Join Our Next Workshop", description: "Learn robotics, coding, and AI through practical experiences.", inquiry: "Join Program" },
  { icon: Handshake, title: "Partner with Us", description: "Collaborate with ClueCode on meaningful innovation projects.", inquiry: "Partner with Us" },
  { icon: Zap, title: "Automate Your Business", description: "Use intelligent digital tools to work smarter and grow faster.", inquiry: "Hire Us" },
  { icon: Heart, title: "Support STEM Education", description: "Help equip the next generation with future-ready skills.", inquiry: "Support Us" },
];

const CTASection: React.FC = () => {
  return (
    <section className="cta-section" aria-labelledby="cta-section-title">
      <div className="cta-container">
        <div className="cta-header">
          <div className="cta-eyebrow"><span className="cta-eyebrow-dot" /> TAKE THE NEXT STEP</div>
          <h2 id="cta-section-title">Be part of what&apos;s next.</h2>
          <p>Be part of innovation, growth, and impact.</p>
        </div>

        <div className="cta-grid">
          {ctas.map((cta, index) => {
            const Icon = cta.icon;

            return (
              <article key={cta.title} className="cta-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="cta-glow" aria-hidden="true" />
                <div className="cta-content">
                  <div className="cta-card-topline">
                    <span>0{index + 1}</span>
                    <div className="cta-icon-wrapper"><Icon className="cta-icon" aria-hidden="true" /></div>
                  </div>
                  <h3 className="cta-title">{cta.title}</h3>
                  <p className="cta-description">{cta.description}</p>
                  <Link
                    to={`/contact?inquiry=${encodeURIComponent(cta.inquiry)}`}
                    className="cta-cta"
                  >
                    <span>Explore</span>
                    <span className="cta-link-icon"><ArrowUpRight size={18} aria-hidden="true" /></span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CTASection;
