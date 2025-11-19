const API_URL = "http://localhost:5000";

// Add Book
export async function addBook(data) {
  const res = await fetch(`${API_URL}/api/books`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

// Get All Books
export async function getBooks() {
  const res = await fetch(`${API_URL}/api/books`);
  return res.json();
}
export async function handleAddBook() {
  const newBook = {
    title: bookTitle,
    author: bookAuthor,
  };

  const response = await addBook(newBook);
  console.log("Saved:", response);
}