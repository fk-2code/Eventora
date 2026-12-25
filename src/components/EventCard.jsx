import { Link } from "react-router-dom";

function EventCard({ event }) {
  return (
    <div className="event-card">
      <img src={event.image} alt={event.title} className="event-image" />

      <div className="event-info">
        <span className="event-category">{event.category}</span>

        <h3>{event.title}</h3>

        <p className="event-date">📅 {event.date}</p>

        <p className="event-location">📍 {event.location}</p>

        <Link to={`/events/${event.id}`} className="details-link">
          View Details →
        </Link>
      </div>
    </div>
  );
}

export default EventCard;
