import { useState } from "react";
import { BookPlus } from "lucide-react";
import Card from "@/components/Card";
import Button from "@/components/Button";
import Input from "@/components/Input";
import { addBook } from "../api/books";

interface BookFormData {
  title: string;
  author: string;
  genre: string;
  pages: string;
  status: "want-to-read" | "currently-reading" | "finished";
  startDate: string;
  endDate: string;
  rating: string;
  notes: string;
}

export default function AddBook() {
  const [formData, setFormData] = useState<BookFormData>({
    title: '',
    author: '',
    genre: '',
    pages: '',
    status: '',
    startDate: '',
    endDate: '',
    rating: '',
    notes: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await addBook(formData);
      console.log("Book saved:", response);
      alert("Book added successfully!");

      // Reset form
      setFormData({
        title: '',
        author: '',
        genre: '',
        pages: '',
        status: '',
        startDate: '',
        endDate: '',
        rating: '',
        notes: ''
      });
    } catch (error) {
      console.error("Error saving book:", error);
      alert("Failed to add book");
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Add a Book</h1>
        <p className="text-gray-600">Track your reading journey one book at a time</p>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-[#F9F6F3] flex items-center justify-center">
              <BookPlus className="w-6 h-6 text-[#C9ADA7]" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800">Book Details</h2>
          </div>

          {/* Title & Author */}
          <div className="grid md:grid-cols-2 gap-6">
            <Input
              label="Book Title"
              placeholder="Enter book title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
            <Input
              label="Author"
              placeholder="Enter author name"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              required
            />
          </div>

          {/* Genre & Pages */}
          <div className="grid md:grid-cols-2 gap-6">
            <Input
              label="Genre"
              placeholder="e.g., Fiction, Mystery"
              value={formData.genre}
              onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
            />
            <Input
              label="Pages"
              type="number"
              placeholder="Number of pages"
              value={formData.pages}
              onChange={(e) => setFormData({ ...formData, pages: e.target.value })}
            />
          </div>

          {/* Status & Rating */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700">
                Reading Status <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                required
                className="w-full px-4 py-2.5 rounded-lg border border-[#E8DDD3] bg-white focus:outline-none focus:ring-2 focus:ring-[#D4C5B9] focus:border-transparent transition-all"
              >
                <option value="" disabled>Select Status</option> 
                <option value="want-to-read">Want to Read</option>
                <option value="currently-reading">Currently Reading</option>
                <option value="finished">Finished</option>
              </select>
            </div>

            <Input
              label="Rating (1-5)"
              type="number"
              placeholder="Rate this book"
              value={formData.rating}
              onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
            />
          </div>

          {/* Start & End Dates */}
          <div className="grid md:grid-cols-2 gap-6">
            <Input
              label="Start Date"
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
            />
            <Input
              label="End Date"
              type="date"
              value={formData.endDate}
              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
            />
          </div>

          {/* Notes */}
          <Input
            label="Notes & Reflections"
            placeholder="What did you think about this book?"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            multiline
            rows={4}
          />

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <Button type="submit" size="lg">Add Book</Button>
            <Button
              type="button"
              variant="secondary"
              size="lg"
              onClick={() =>
                setFormData({
                  title: '',
                  author: '',
                  genre: '',
                  pages: '',
                  status: '',
                  startDate: '',
                  endDate: '',
                  rating: '',
                  notes: ''
                })
              }
            >
              Clear Form
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
