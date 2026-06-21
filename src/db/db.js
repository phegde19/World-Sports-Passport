import Dexie from "dexie";

export const db = new Dexie("WorldSportsPassport");

db.version(1).stores({
  events: "id,status"
});