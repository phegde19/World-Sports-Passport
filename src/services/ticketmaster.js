const API_KEY = import.meta.env.VITE_TM_KEY;

export async function searchEvents(keyword) {
  const response = await fetch(
    `https://app.ticketmaster.com/discovery/v2/events.json?keyword=${keyword}&apikey=${API_KEY}`
  );

  return response.json();
}