import { BookOpen, Heart, TrendingUp, Sparkles } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div className="space-y-12">
      <section className="text-center py-12">
        <div className="inline-flex items-center gap-2 bg-[#F9F6F3] px-4 py-2 rounded-full mb-6">
          <Sparkles className="w-4 h-4 text-[#C9ADA7]" />
          <span className="text-sm text-gray-700">Welcome to your reading sanctuary</span>
        </div>
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          Track Your Reading Journey
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          Discover the connection between what you read and how you feel.
          A beautiful space to log books, track progress, and journal your emotions.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button onClick={() => onNavigate('add-book')} size="lg">
            Add Your First Book
          </Button>
          <Button onClick={() => onNavigate('dashboard')} variant="secondary" size="lg">
            View Dashboard
          </Button>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        <Card hover onClick={() => onNavigate('reading-log')}>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#F9F6F3] flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6 text-[#C9ADA7]" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Reading Log</h3>
            <p className="text-gray-600">
              Keep track of every book you read with detailed notes and ratings
            </p>
          </div>
        </Card>

        <Card hover onClick={() => onNavigate('mood-journal')}>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#F9F6F3] flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-[#C9ADA7]" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Mood Journal</h3>
            <p className="text-gray-600">
              Reflect on your emotions and discover patterns in your wellness
            </p>
          </div>
        </Card>

        <Card hover onClick={() => onNavigate('dashboard')}>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#F9F6F3] flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-[#C9ADA7]" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Analytics</h3>
            <p className="text-gray-600">
              Visualize your reading habits and emotional patterns over time
            </p>
          </div>
        </Card>
      </section>

      <section className="bg-gradient-to-br from-[#F9F6F3] to-[#E8DDD3] rounded-2xl p-8 md:p-12">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Why Track Your Reading?
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            Research shows that mindful reading combined with emotional awareness
            can improve mental wellness, reduce stress, and enhance personal growth.
          </p>
          <div className="grid sm:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-[#C9ADA7] mb-2">📚</div>
              <div className="text-sm text-gray-700">Build better reading habits</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#C9ADA7] mb-2">💭</div>
              <div className="text-sm text-gray-700">Understand your emotions</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#C9ADA7] mb-2">✨</div>
              <div className="text-sm text-gray-700">Discover meaningful insights</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
