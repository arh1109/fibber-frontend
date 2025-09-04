import React from 'react';
import { Home, Users, MessageCircle, Bell, FileText, Briefcase, User, Settings, LogOut, Bookmark, Hash } from 'lucide-react';
import { Button } from './ui/button';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const navigationItems = [
    { id: 'feed', label: 'Feed', icon: Home },
    { id: 'communities', label: 'Communities', icon: Hash },
    { id: 'network', label: 'Network', icon: Users },
    { id: 'chat', label: 'Chat', icon: MessageCircle },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'Marketplace', label: 'Marketplace', icon: FileText },
    { id: 'jobs', label: 'Jobs', icon: Briefcase },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark },
  ];

  const secondaryItems = [
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'logout', label: 'Logout', icon: LogOut },
  ];

  return (
    <div className="h-full bg-white border-r p-6 flex flex-col" style={{ borderColor: '#E5E7EB' }}>
      {/* Logo */}
      <div className="mb-8">
        <h1 className="text-xl font-bold" style={{ color: '#1A73E8', fontSize: '22px' }}>
          Mera Pradesh
        </h1>
        <p className="text-xs opacity-70" style={{ color: '#6B7280' }}>
          Social Network
        </p>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-full text-left transition-all ${
                isActive 
                  ? 'bg-blue-50 text-blue-600' 
                  : 'hover:bg-gray-50 text-gray-700'
              }`}
              style={{ 
                backgroundColor: isActive ? '#EBF4FF' : undefined,
                color: isActive ? '#1A73E8' : '#111827'
              }}
            >
              <Icon size={20} />
              <span style={{ fontSize: '15px' }}>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Secondary Navigation */}
      <div className="space-y-2 pt-4 border-t" style={{ borderColor: '#E5E7EB' }}>
        {secondaryItems.map((item) => {
          const Icon = item.icon;
          
          return (
            <button
              key={item.id}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-full text-left hover:bg-gray-50 transition-all"
              style={{ color: '#6B7280', fontSize: '15px' }}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}