import { useEffect, useState } from "react";
import { db } from "../db/db";

export default function Dashboard() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    async function load() {
      const events = await db.events.toArray();

      setCount(events.length);
    }

    load();
  }, []);

  return (
    <div style={{ padding: "1rem" }}>
      <h1>World Sports Passport</h1>

      <h2>Saved Events</h2>

      <p>{count}</p>
    </div>
  );
}