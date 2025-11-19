import { useState, useEffect } from "react";
import { BookOpen, Heart, Target, TrendingUp } from "lucide-react";
import Card from "../components/Card";
import { getBooks } from "../api/books";
import { getMoodEntries } from "../api/mood";

export default function Dashboard() {
  const [books, setBooks] = useState<any[]>([]);
  const [moods, setMoods] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const booksData = await getBooks();
        setBooks(booksData);

        const moodsData = await getMoodEntries();
        setMoods(moodsData);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      }
    };
    fetchData();
  }, []);

const booksRead = books.filter(b => b.status === "finished").length;
const currentlyReading = books.filter(b => b.status === "currently-reading" || b.status === "want-to-read").length;

  const totalBooks = 24; // example annual goal
  const progressPercent = Math.min(Math.round((booksRead / totalBooks) * 100), 100);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
        <p className="text-gray-600">Your reading and mood overview</p>
      </div>

      {/* Summary Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#F9F6F3] flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-[#C9ADA7]" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Books Read</p>
              <p className="text-2xl font-bold text-gray-800">4</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#F9F6F3] flex items-center justify-center">
              <Target className="w-6 h-6 text-[#C9ADA7]" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Currently Reading</p>
              <p className="text-2xl font-bold text-gray-800">1</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#F9F6F3] flex items-center justify-center">
              <Heart className="w-6 h-6 text-[#C9ADA7]" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Mood Entries</p>
              <p className="text-2xl font-bold text-gray-800">{moods.length}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#F9F6F3] flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-[#C9ADA7]" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Reading Streak</p>
              <p className="text-2xl font-bold text-gray-800">0 days</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Books</h2>
          <div className="space-y-4">
            {books.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <BookOpen className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>No recent books yet</p>
                <p className="text-sm mt-1">Start by adding your first book!</p>
              </div>
            ) : (
              books.slice(-5).reverse().map((b) => (
                <div key={b._id} className="p-3 border rounded-lg">
                  <p className="font-semibold">{b.title}</p>
                  <p className="text-sm text-gray-500">{b.author}</p>
                </div>
              ))
            )}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Mood Trends</h2>
          <div className="space-y-4">
            {moods.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <Heart className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>No mood entries yet</p>
                <p className="text-sm mt-1">Start journaling your emotions!</p>
              </div>
            ) : (
              moods.slice(0, 5).map((m) => (
                <div key={m._id} className="p-3 border rounded-lg">
                  <p className="font-semibold">{m.mood}</p>
                  <p className="text-sm text-gray-500">{m.entry}</p>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>

      {/* Reading Goal Progress */}
      <Card>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Reading Goal Progress</h2>
        <div className="space-y-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Annual Goal: {booksRead} / {totalBooks} books</span>
            <span className="text-gray-600">{progressPercent}%</span>
          </div>
          <div className="w-full bg-[#F5F0EB] rounded-full h-3">
            <div className="bg-[#C9ADA7] h-3 rounded-full" style={{ width: `${progressPercent}%` }}></div>
          </div>
          <p className="text-sm text-gray-600">
            Set your reading goals and track your progress throughout the year
          </p>
        </div>
      </Card>
    </div>
  );
}
