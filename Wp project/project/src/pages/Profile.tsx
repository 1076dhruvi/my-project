import { User, Mail, Calendar, Target, BookOpen } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { useState, useEffect } from 'react';

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'Book Lover',
    email: 'reader@example.com',
    joinDate: '2024-01-01',
    yearlyGoal: '24',
    favoriteGenre: 'Fiction'
  });

  const [books, setBooks] = useState<any[]>([]);

  // Fetch all books from backend
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await fetch("http://localhost:5000/books/all");
        const data = await res.json();
        setBooks(data);
      } catch (err) {
        console.error("Error fetching books:", err);
      }
    };
    fetchBooks();
  }, []);

  const handleSave = () => {
    console.log('Saving profile:', profileData);
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Profile Info Card */}
      <Card>
        <div className="flex flex-col sm:flex-row items-center gap-6 mb-8">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#E8DDD3] to-[#C9ADA7] flex items-center justify-center">
            <User className="w-12 h-12 text-white" />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-2xl font-bold text-gray-800">{profileData.name}</h2>
            <p className="text-gray-600">{profileData.email}</p>
            <div className="flex items-center gap-2 mt-2 text-sm text-gray-500 justify-center sm:justify-start">
              <Calendar className="w-4 h-4" />
              <span>Member since {new Date(profileData.joinDate).toLocaleDateString()}</span>
            </div>
          </div>
          <Button
            onClick={() => setIsEditing(!isEditing)}
            variant={isEditing ? 'secondary' : 'primary'}
          >
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </Button>
        </div>

        {isEditing ? (
          <div className="space-y-6">
            <Input
              label="Name"
              value={profileData.name}
              onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
            />
            <Input
              label="Email"
              type="email"
              value={profileData.email}
              onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
            />
            <Input
              label="Yearly Reading Goal"
              type="number"
              value={profileData.yearlyGoal}
              onChange={(e) => setProfileData({ ...profileData, yearlyGoal: e.target.value })}
            />
            <Input
              label="Favorite Genre"
              value={profileData.favoriteGenre}
              onChange={(e) => setProfileData({ ...profileData, favoriteGenre: e.target.value })}
            />
            <Button onClick={handleSave}>Save Changes</Button>
          </div>
        ) : null}
      </Card>

      {/* Reading Statistics Card */}
      <Card>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Reading Statistics</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-[#F9F6F3] rounded-lg">
            <p className="text-3xl font-bold text-[#C9ADA7]">4</p>
            <p className="text-sm text-gray-600 mt-1">Total Books</p>
          </div>
          <div className="text-center p-4 bg-[#F9F6F3] rounded-lg">
            <p className="text-3xl font-bold text-[#C9ADA7]">{books.reduce((acc, b) => acc + (b.pagesRead || 0), 423)}</p>
            <p className="text-sm text-gray-600 mt-1">Pages Read</p>
          </div>
          <div className="text-center p-4 bg-[#F9F6F3] rounded-lg">
            <p className="text-3xl font-bold text-[#C9ADA7]">1</p>
            <p className="text-sm text-gray-600 mt-1">Mood Entries</p>
          </div>
        </div>
      </Card>

      {/* User's Books Card */}
      <Card>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">My Books</h2>
        {books.length > 0 ? (
          <ul className="space-y-2">
            {books.map((book) => (
              <li key={book._id} className="p-2 bg-[#F9F6F3] rounded-lg flex justify-between">
                <div>
                  <p className="font-medium text-gray-800">{book.title}</p>
                  <p className="text-sm text-gray-600">{book.author}</p>
                </div>
                <div className="text-sm text-gray-500">
                  {book.pagesRead || 0}/{book.totalPages || 0} pages
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p>4 books added </p>
        )}
      </Card>
    </div>
  );
}

