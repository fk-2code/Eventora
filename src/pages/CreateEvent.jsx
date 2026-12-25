import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateEvent({ addEvent }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    date: "",
    location: "",
    image: "",
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  }

  function validate() {
    const newErrors = {};

    if (!form.title.trim()) {
      newErrors.title = "Event title is required";
    } else if (form.title.trim().length < 3) {
      newErrors.title = "Title must contain at least 3 characters";
    }

    if (!form.description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!form.category) {
      newErrors.category = "Please select a category";
    }

    if (!form.date) {
      newErrors.date = "Event date is required";
    } else if (form.date < new Date().toISOString().split("T")[0]) {
      newErrors.date = "Please select a future date";
    }

    if (!form.location.trim()) {
      newErrors.location = "Location is required";
    }

    if (!form.image.trim()) {
      newErrors.image = "Image URL is required";
    } else {
      try {
        const url = new URL(form.image);

        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error();
        }
      } catch {
        newErrors.image = "Please enter a valid image URL";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    const newEvent = {
      ...form,
      id: Date.now(),
    };

    addEvent(newEvent);

    navigate("/");
  }

  return (
    <div className="form-container">
      <div className="form-heading">
        <span className="section-label">SHARE YOUR EXPERIENCE</span>

        <h1>Create an Event</h1>

        <p>Fill in the information below to publish your event.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="title">Event Title</label>

          <input
            id="title"
            name="title"
            type="text"
            placeholder="Enter event title"
            value={form.title}
            onChange={handleChange}
          />

          {errors.title && <span className="field-error">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>

          <textarea
            id="description"
            name="description"
            placeholder="Describe your event..."
            value={form.description}
            onChange={handleChange}
            rows="5"
          />

          {errors.description && (
            <span className="field-error">{errors.description}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>

          <select
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option value="">Select category</option>
            <option value="Technology">Technology</option>
            <option value="Education">Education</option>
            <option value="Business">Business</option>
            <option value="Music">Music</option>
            <option value="Sports">Sports</option>
            <option value="Other">Other</option>
          </select>

          {errors.category && (
            <span className="field-error">{errors.category}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="date">Event Date</label>

          <input
            id="date"
            name="date"
            type="date"
            min={new Date().toISOString().split("T")[0]}
            value={form.date}
            onChange={handleChange}
          />

          {errors.date && <span className="field-error">{errors.date}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="location">Location</label>

          <input
            id="location"
            name="location"
            type="text"
            placeholder="e.g. Addis Ababa"
            value={form.location}
            onChange={handleChange}
          />

          {errors.location && (
            <span className="field-error">{errors.location}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="image">Image URL</label>

          <input
            id="image"
            name="image"
            type="url"
            placeholder="https://example.com/image.jpg"
            value={form.image}
            onChange={handleChange}
          />

          {errors.image && <span className="field-error">{errors.image}</span>}
        </div>

        <button type="submit" className="submit-btn">
          Publish Event
        </button>
      </form>
    </div>
  );
}

export default CreateEvent;
