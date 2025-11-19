const API_URL = "http://localhost:5000/api/moodEntries";

// Get all mood entries
export async function getMoodEntries() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    // try to parse error message if backend sent JSON
    let errorMsg = "Failed to fetch mood entries";
    try {
      const errorData = await response.json();
      errorMsg = errorData.error || errorMsg;
    } catch {}
    throw new Error(errorMsg);
  }

  const data = await response.json();
  return data;
}
