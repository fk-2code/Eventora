import getEventImage from "../data/eventImages";
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

function EventDetails({ createdEvents }) {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getEvent() {
      try {
        const createdEvent = createdEvents.find(
          (item) => String(item.id) === id,
        );

        if (createdEvent) {
          setEvent(createdEvent);
          return;
        }

        if (id.startsWith("api-")) {
          const response = await fetch(
            `https://jsonplaceholder.typicode.com/posts/${id.replace("api-", "")}`,
          );

          if (!response.ok) {
            throw new Error("Event not found");
          }

          const post = await response.json();

          const categories = ["Technology", "Education", "Business", "Music"];

          const category = categories[(post.id - 1) % 4];

          setEvent({
            id: `api-${post.id}`,
            title: post.title,
            description: post.body,
            category,
            date: "2027-01-15",
            location: "Addis Ababa",
            image: getEventImage(category),
          });
        } else {
          setError("Event not found.");
        }
      } catch (err) {
        setError("Unable to load event details.");
      } finally {
        setLoading(false);
      }
    }

    getEvent();
  }, [id, createdEvents]);

  if (loading) {
    return <p className="status-message">Loading event...</p>;
  }

  if (error || !event) {
    return (
      <div className="container">
        <h2>{error || "Event not found"}</h2>
        <Link to="/" className="primary-btn">
          Back Home
        </Link>
      </div>
    );
  }

  return (
    <div className="container details-container">
      <img src={event.image} alt={event.title} className="details-image" />

      <div className="details-content">
        <span className="event-category">{event.category}</span>

        <h1>{event.title}</h1>

        <p className="details-description">{event.description}</p>

        <div className="details-box">
          <p>
            <strong>Date:</strong> {event.date}
          </p>

          <p>
            <strong>Location:</strong> {event.location}
          </p>

          <p>
            <strong>Category:</strong> {event.category}
          </p>
        </div>

        <Link to="/" className="primary-btn">
          ← Back to Events
        </Link>
      </div>
    </div>
  );
}

export default EventDetails;
