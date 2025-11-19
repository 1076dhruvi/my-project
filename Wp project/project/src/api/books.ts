const API_URL = "http://localhost:5000/api/books";

export async function addBook(bookData: any) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bookData),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Failed to add book");
  return data;
}

export async function getBooks() {
  const response = await fetch(`${API_URL}/all`);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Failed to fetch books");
  return data;
}
