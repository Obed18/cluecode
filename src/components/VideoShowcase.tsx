import React, { useState } from "react";
import { Play } from "lucide-react";
import "../styles/VideoShowcase.css";

const VideoShowcase: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="video-section">
      <div className="video-container">
        <div className="video-header fade-in">
          <h2>See Our Impact in Action</h2>
          <p>Watch how we're transforming lives and communities</p>
        </div>

        <div
          className="video-wrapper fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          {!isPlaying ? (
            <div
              className="video-thumbnail"
              onClick={() => setIsPlaying(true)}
            >
              <div className="overlay"></div>
              <div className="thumbnail-content">
                <div className="play-button">
                  <Play className="play-icon" />
                </div>
                <p>Watch Our Story</p>
              </div>
            </div>
          ) : (
            <video
              src="/videos/sample-video.mp4"
              className="video-iframe"
              controls
              autoPlay
            />
          )}
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number teal">10+</div>
            <div className="stat-text">Youth Trained in STEM</div>
          </div>
          <div className="stat-card">
            <div className="stat-number green">50+</div>
            <div className="stat-text">Businesses Automated</div>
          </div>
          <div className="stat-card">
            <div className="stat-number yellow">1</div>
            <div className="stat-text">Smart Farms Deployed</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoShowcase;
