import { useState } from 'react';
import { BookText, Star, Calendar, Search } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';

export default function ReadingLog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Reading Log</h1>
        <p className="text-gray-600">Your complete reading history</p>
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search books..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#E8DDD3] bg-white focus:outline-none focus:ring-2 focus:ring-[#D4C5B9] focus:border-transparent transition-all"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 rounded-lg border border-[#E8DDD3] bg-white focus:outline-none focus:ring-2 focus:ring-[#D4C5B9] focus:border-transparent transition-all"
          >
            <option value="all">All Books</option>
            <option value="currently-reading">Currently Reading</option>
            <option value="finished">Finished</option>
            <option value="want-to-read">Want to Read</option>
          </select>
        </div>
      </Card>

      <div className="grid gap-6">
        <Card>
          <div className="text-center py-16">
            <BookText className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No books yet</h3>
            <p className="text-gray-600 mb-6">
              Start building your reading log by adding your first book
            </p>
            <Button>Add Your First Book</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
