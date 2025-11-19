import { Home, LayoutDashboard, BookPlus, BookText, Heart, User, X } from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'add-book', label: 'Add Book', icon: BookPlus },
  { id: 'reading-log', label: 'Reading Log', icon: BookText },
  { id: 'mood-journal', label: 'Mood Journal', icon: Heart },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function Sidebar({ currentPage, onNavigate, isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen bg-white border-r border-[#F5F0EB] w-64 z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 lg:hidden">
            <span className="text-xl font-semibold text-gray-800">Menu</span>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-[#F5F0EB] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    onClose();
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-[#E8DDD3] text-gray-800 font-medium'
                      : 'text-gray-600 hover:bg-[#F5F0EB]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-[#F5F0EB]">
            <div className="bg-[#F9F6F3] rounded-lg p-4">
              <p className="text-sm text-gray-600">
                Keep track of your reading journey and emotional wellness.
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
