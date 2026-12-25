import getEventImage from "../data/eventImages";
import { useState, useEffect } from "react";
import EventCard from "../components/EventCard";

function Home({ createdEvents }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchEvents() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=8",
        );

        if (!response.ok) {
          throw new Error("Failed to fetch events");
        }

        const data = await response.json();

        const formattedEvents = data.map((post, index) => {
          const categories = ["Technology", "Education", "Business", "Music"];

          const category = categories[index % 4];

          return {
            id: `api-${post.id}`,
            title: post.title.split(" ").slice(0, 4).join(" "),
            description: post.body,
            category,
            date: `2027-01-${String(index + 5).padStart(2, "0")}`,
            location: ["Addis Ababa", "Adama", "Hawassa", "Dire Dawa"][
              index % 4
            ],
            image: getEventImage(category),
          };
        });
        setEvents(formattedEvents);
      } catch (err) {
        setError("Unable to load events. please try again.");
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, []);
  const allEvents = [...createdEvents, ...events];

  const filteredEvents = allEvents.filter((event) =>
    event.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="container">
      <section className="hero">
        <div>
          <span className="hero-label">DISCOVER SOMETHING NEW</span>

          <h1>
            Find Events.
            <br />
            Create Memories.
          </h1>

          <p>
            Discover exciting events happening around you and create your own
            experiences.
          </p>

          <a href="#events" className="primary-btn">
            Explore Events
          </a>
        </div>
      </section>

      <section className="events-section" id="events">
        <div className="section-heading">
          <div>
            <span className="section-label">WHAT'S HAPPENING</span>

            <h2>Explore Events</h2>
          </div>

          <input
            type="text"
            placeholder="Search events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>

        {loading && <p className="status-message">Loading events...</p>}

        {error && (
          <div className="error-message">
            {error}
            <button onClick={() => window.location.reload()}>Try Again</button>
          </div>
        )}

        {!loading && !error && filteredEvents.length === 0 && (
          <p className="status-message">No events found. Try another search.</p>
        )}

        {!loading && !error && (
          <div className="event-grid">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;
