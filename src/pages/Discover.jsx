import { useState } from "react";
import { searchEvents } from "../services/ticketmaster";
import { db } from "../db/db";

export default function Discover() {
  const [searchTerm, setSearchTerm] = useState("");
  const [events, setEvents] = useState([]);

  async function handleSearch() {
    const data = await searchEvents(searchTerm);

    setEvents(data._embedded?.events || []);
  }

  async function saveEvent(event) {
    await db.events.put({
      id: event.id,
      name: event.name,
      date: event.dates?.start?.localDate,
      venue: event._embedded?.venues?.[0]?.name,
      city: event._embedded?.venues?.[0]?.city?.name,
      status: "want-to-go"
    });

    alert("Saved!");
  }

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Discover Events</h1>

      <input
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search events..."
      />

      <button onClick={handleSearch}>Search</button>

      {events.map((event) => (
        <div
          key={event.id}
          style={{
            border: "1px solid gray",
            padding: "1rem",
            marginTop: "1rem"
          }}
        >
          <h3>{event.name}</h3>

          <p>{event.dates?.start?.localDate}</p>

          <p>{event._embedded?.venues?.[0]?.name}</p>

          <p>{event._embedded?.venues?.[0]?.city?.name}</p>

          <button onClick={() => saveEvent(event)}>
            Save to Bucket List
          </button>
        </div>
      ))}
    </div>
  );
}