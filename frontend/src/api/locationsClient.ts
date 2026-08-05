const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export async function fetchLocations(): Promise<string[]> {
  const response = await fetch(`${BASE_URL}/locations`);
  if (!response.ok) {
    throw new Error('Could not connect to the backend.');
  }
  const data = await response.json();
  return data.locations;
}
