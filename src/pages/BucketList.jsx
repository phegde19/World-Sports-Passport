import { useEffect, useState } from "react";
import { db } from "../db/db";

export default function BucketList() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    async function load() {
      const saved = await db.events.toArray();

      setEvents(saved);
    }

    load();
  }, []);

  return (
    <div style={{ padding: "1rem" }}>
      <h1>My Bucket List</h1>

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

          <p>{event.date}</p>

          <p>{event.venue}</p>

          <p>{event.city}</p>

          <p>Status: {event.status}</p>
        </div>
      ))}
    </div>
  );
}