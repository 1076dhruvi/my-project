import { useState, useEffect } from 'react';
import { Heart, Plus } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import Input from '../components/Input';

const moodOptions = [
  { emoji: '😊', label: 'Happy', color: 'bg-yellow-100' },
  { emoji: '😌', label: 'Calm', color: 'bg-blue-100' },
  { emoji: '😔', label: 'Sad', color: 'bg-gray-100' },
  { emoji: '😟', label: 'Anxious', color: 'bg-purple-100' },
  { emoji: '😠', label: 'Angry', color: 'bg-red-100' },
  { emoji: '😴', label: 'Tired', color: 'bg-indigo-100' }
];

export default function MoodJournal() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMood, setSelectedMood] = useState('');
  const [journalEntry, setJournalEntry] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [entries, setEntries] = useState<any[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch mood entries
  const fetchEntries = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/moodEntries');
      if (!res.ok) {
        const errorData = await res.json();
        console.error('Error fetching entries:', errorData.error);
        return;
      }
      const data = await res.json();
      setEntries(data);
    } catch (err) {
      console.error('Network error fetching entries:', err);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  // Safe submit function
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMood || !journalEntry) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('http://localhost:5000/api/moodEntries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mood: selectedMood, entry: journalEntry, date })
      });

      const data = await res.json(); // always parse JSON
      if (!res.ok) throw new Error(data.error || 'Failed to save mood entry');

      alert(data.message); // success message
      setIsModalOpen(false);
      setSelectedMood('');
      setJournalEntry('');
      setDate(new Date().toISOString().split('T')[0]);
      await fetchEntries(); // safely refresh entries
    } catch (err: any) {
      console.error(err);
      alert(err.message || 'Error saving mood entry');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Mood Journal</h1>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="w-5 h-5 mr-2" /> New Entry
        </Button>
      </div>

      {/* Mood Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {moodOptions.map((mood) => (
          <Card key={mood.label} className={`${mood.color} text-center`}>
            <div className="text-4xl mb-2">{mood.emoji}</div>
            <p>{mood.label}</p>
            <p className="text-sm">{entries.filter(e => e.mood === mood.label).length} entries</p>
          </Card>
        ))}
      </div>

      {/* Recent Entries */}
      <Card>
        <h2 className="text-xl font-semibold mb-4">Recent Entries</h2>
        {entries.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p>No journal entries yet</p>
            <Button onClick={() => setIsModalOpen(true)}>Create Your First Entry</Button>
          </div>
        ) : (
          <div className="space-y-4">
            {entries.map((entry) => (
              <Card key={entry._id} className="p-4">
                <div className="flex justify-between mb-2">
                  <span>{entry.mood}</span>
                  <span className="text-sm text-gray-500">{new Date(entry.date).toLocaleDateString()}</span>
                </div>
                <p>{entry.entry}</p>
              </Card>
            ))}
          </div>
        )}
      </Card>

      {/* Modal Form */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Mood Entry">
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
          <div>
            <p>How are you feeling?</p>
            <div className="grid grid-cols-3 gap-3">
              {moodOptions.map((mood) => (
                <button
                  key={mood.label}
                  type="button"
                  onClick={() => setSelectedMood(mood.label)}
                  className={selectedMood === mood.label ? "border-2 border-black" : "border"}
                >
                  <div className="text-3xl">{mood.emoji}</div>
                  <div>{mood.label}</div>
                </button>
              ))}
            </div>
          </div>
          <Input
            placeholder="What's on your mind?"
            value={journalEntry}
            onChange={(e) => setJournalEntry(e.target.value)}
            multiline
            rows={6}
            required
          />
          <div className="flex gap-4">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Save Entry'}
            </Button>
            <Button type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
