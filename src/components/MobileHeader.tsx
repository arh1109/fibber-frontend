import React from 'react';
import { Search, Plus, MessageCircle, Bell } from 'lucide-react';
import { Button } from './ui/button';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';

interface MobileHeaderProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function MobileHeader({ activeSection, onSectionChange }: MobileHeaderProps) {
  return (
    <div 
      className="sticky top-0 z-50 bg-white border-b px-4 py-3"
      style={{ borderColor: '#E5E7EB' }}
    >
      <div className="flex items-center justify-between mb-3">
        {/* Logo */}
        <div>
          <h1 
            className="font-bold"
            style={{ color: '#1A73E8', fontSize: '18px' }}
          >
            Fibber
          </h1>
          <p style={{ color: '#6B7280', fontSize: '10px' }}>
            Social Network
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="ghost"
            className="rounded-full p-2"
            onClick={() => onSectionChange('notifications')}
          >
            <Bell size={20} style={{ color: '#6B7280' }} />
          </Button>
          
          <Button
            size="sm"
            variant="ghost"
            className="rounded-full p-2"
            onClick={() => onSectionChange('chat')}
          >
            <MessageCircle size={20} style={{ color: '#6B7280' }} />
          </Button>
          
          <Button
            size="sm"
            className="rounded-full p-2"
            style={{ backgroundColor: '#1A73E8', color: 'white' }}
            onClick={() => onSectionChange('create')}
          >
            <Plus size={20} />
          </Button>
        </div>
      </div>

      {/* Tab Navigation for Main Sections */}
      {(activeSection === 'feed' || activeSection === 'explore' || activeSection === 'communities') && (
        <Tabs 
          value={activeSection} 
          onValueChange={onSectionChange}
          className="w-full"
        >
          <TabsList 
            className="grid w-full grid-cols-3 bg-gray-50"
            style={{ backgroundColor: '#F9FAFB' }}
          >
            <TabsTrigger 
              value="feed"
              style={{ fontSize: '15px' }}
            >
              Feed
            </TabsTrigger>
            <TabsTrigger 
              value="explore"
              style={{ fontSize: '15px' }}
            >
              Explore
            </TabsTrigger>
            <TabsTrigger 
              value="communities"
              style={{ fontSize: '15px' }}
            >
              Communities
            </TabsTrigger>
          </TabsList>
        </Tabs>
      )}

      {/* Section-specific headers */}
      {activeSection === 'jobs' && (
        <div className="text-center">
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
            Job Opportunities
          </h2>
          <p style={{ fontSize: '12px', color: '#6B7280' }}>
            Discover your next career opportunity
          </p>
        </div>
      )}

      {activeSection === 'Marketplace' && (
        <div className="text-center">
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
            Government Marketplace
          </h2>
          <p style={{ fontSize: '12px', color: '#6B7280' }}>
            Explore funding and support programs
          </p>
        </div>
      )}

      {activeSection === 'bookmarks' && (
        <div className="text-center">
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
            Bookmarks
          </h2>
          <p style={{ fontSize: '12px', color: '#6B7280' }}>
            Your saved posts, jobs, and Marketplace
          </p>
        </div>
      )}

      {activeSection === 'notifications' && (
        <div className="text-center">
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
            Notifications
          </h2>
        </div>
      )}

      {activeSection === 'chat' && (
        <div className="text-center">
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
            Messages
          </h2>
        </div>
      )}
    </div>
  );
}