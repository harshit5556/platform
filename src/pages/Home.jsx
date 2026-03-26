import "./Home.css";
import { useState } from "react";

// FontAwesome
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUsers } from "@fortawesome/free-solid-svg-icons";

const Home = () => {
  const [photos, setPhotos] = useState(10);
  const [video, setVideo] = useState(50);

  return (
    <div className="container">

      {/* Tabs */}
      <div className="tabs">
        <span className="active">Platform</span>
      </div>

      {/* Main Card */}
      <div className="main-card">

        <h2>Platform Configuration</h2>
        <p className="subtitle">
          Manage user registration and content moderation settings
        </p>

        {/* USER MANAGEMENT */}
        <h3>User Management</h3>
        <div className="grid">

          <div className="setting-card blue">
            <div>
              <FontAwesomeIcon icon={faUsers} />
              <h4>User Registration</h4>
              <p>Allow new parent registrations</p>
            </div>
            <input type="checkbox" />
          </div>

          <div className="setting-card green">
            <div>
              <h4>Daycare Registration</h4>
              <p>Allow new daycare registrations</p>
            </div>
            <input type="checkbox" />
          </div>

        </div>

        <div className="divider"></div>

        {/* CONTENT MODERATION */}
        <h3>Content Moderation</h3>
        <div className="grid">

          <div className="setting-card purple">
            <div>
              <h4>Manual Approval</h4>
              <p>Require admin approval for daycares</p>
            </div>
            <input type="checkbox" />
          </div>

          <div className="setting-card orange">
            <div>
              <h4>Review Moderation</h4>
              <p>Moderate reviews before publishing</p>
            </div>
            <input type="checkbox" />
          </div>

        </div>

        <div className="divider"></div>

        {/* Upload Limits */}
        <h3>Upload Limits</h3>

        <div className="inputs">

          {/* Photos */}
          <div>
            <label>Maximum Photos per Daycare</label>

            <div className="input-box">
              <input type="text" value={photos} readOnly />

              <div className="controls">
                <span onClick={() => setPhotos(photos + 1)}>▲</span>
                <span onClick={() => photos > 0 && setPhotos(photos - 1)}>▼</span>
              </div>
            </div>
          </div>

          {/* Video */}
          <div>
            <label>Max Video Size (MB)</label>

            <div className="input-box">
              <input type="text" value={video} readOnly />

              <div className="controls">
                <span onClick={() => setVideo(video + 1)}>▲</span>
                <span onClick={() => video > 0 && setVideo(video - 1)}>▼</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Home;