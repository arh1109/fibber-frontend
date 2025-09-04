import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Feed } from './components/Feed';
import { ExplorePanel } from './components/ExplorePanel';
import { Profile } from './components/Profile';
import { Chat } from './components/Chat';
import { Marketplace } from './components/Marketplace';
import { Jobs } from './components/Jobs';
import { Communities } from './components/Communities';
import { Bookmarks } from './components/Bookmarks';
import { Notifications } from './components/Notifications';
import { MobileNavigation } from './components/MobileNavigation';
import { MobileHeader } from './components/MobileHeader';
import { useIsMobile } from './components/ui/use-mobile';

export default function App() {
  const [activeSection, setActiveSection] = useState('feed');
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [selectedChat, setSelectedChat] = useState(null);
  const [selectedCommunity, setSelectedCommunity] = useState(null);
  const [selectedTrend, setSelectedTrend] = useState(null);
  const isMobile = useIsMobile();

  const renderMainContent = () => {
    switch (activeSection) {
      case 'feed':
        return <Feed onProfileClick={setSelectedProfile} selectedTrend={selectedTrend} />;
      case 'communities':
        return <Communities selectedCommunity={selectedCommunity} onCommunitySelect={setSelectedCommunity} />;
      case 'network':
        return <Profile user={selectedProfile} onBack={() => setSelectedProfile(null)} />;
      case 'chat':
        return <Chat selectedChat={selectedChat} onChatSelect={setSelectedChat} />;
      case 'notifications':
        return <Notifications />;
      case 'Marketplace':
        return <Marketplace />;
      case 'jobs':
        return <Jobs />;
      case 'bookmarks':
        return <Bookmarks />;
      case 'profile':
        return <Profile user="current" />;
      case 'explore':
        return <Feed onProfileClick={setSelectedProfile} selectedTrend={selectedTrend} />;
      default:
        return <Feed onProfileClick={setSelectedProfile} selectedTrend={selectedTrend} />;
    }
  };

  if (isMobile) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: '#FAFAFA' }}>
        <MobileHeader 
          activeSection={activeSection} 
          onSectionChange={setActiveSection}
        />
        <main className="pb-16">
          {renderMainContent()}
        </main>
        <MobileNavigation 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#FAFAFA' }}>
      {/* Left Sidebar */}
      <div className="w-[220px] fixed left-0 top-0 h-full">
        <Sidebar 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
        />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 ml-[220px] mr-[320px]">
        <div className="max-w-2xl mx-auto">
          {renderMainContent()}
        </div>
      </div>

      {/* Right Explore Panel */}
      <div className="w-[320px] fixed right-0 top-0 h-full">
        <ExplorePanel 
          onProfileClick={setSelectedProfile} 
          onTrendClick={setSelectedTrend}
          onSectionChange={setActiveSection}
        />
      </div>
    </div>
  );
}