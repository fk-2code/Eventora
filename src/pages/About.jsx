import { Link } from "react-router-dom";

function About() {
  return (
    <div className="container about-container">
      <span className="section-label">ABOUT US</span>

      <h1>Welcome to Eventora</h1>

      <p>
        Eventora is an event discovery and management application that helps
        people explore exciting events and share their own experiences.
      </p>

      <p>
        Whether you are interested in technology, education, business, music or
        sports, Eventora helps you discover something interesting.
      </p>

      <Link to="/create" className="primary-btn">
        Create Your Event
      </Link>
    </div>
  );
}

export default About;
