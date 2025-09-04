import React from 'react';
import { Home, Search, Plus, Heart, User, MessageCircle, Briefcase, FileText, Hash, Bookmark } from 'lucide-react';
import { Button } from './ui/button';
import { Drawer, DrawerContent, DrawerTrigger } from './ui/drawer';
import { toast } from 'sonner@2.0.3';

interface MobileNavigationProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function MobileNavigation({ activeSection, onSectionChange }: MobileNavigationProps) {
  const handleCreatePost = () => {
    toast.success('Create post coming soon! 📝');
  };

  const mainNavItems = [
    { id: 'feed', label: 'Home', icon: Home },
    { id: 'explore', label: 'Explore', icon: Search },
    { id: 'notifications', label: 'Activity', icon: Heart },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  const additionalMenuItems = [
    { id: 'communities', label: 'Communities', icon: Hash },
    { id: 'chat', label: 'Messages', icon: MessageCircle },
    { id: 'jobs', label: 'Jobs', icon: Briefcase },
    { id: 'Marketplace', label: 'Marketplace', icon: FileText },
    { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark }
  ];

  return (
    <>
      {/* Bottom Navigation */}
      <div 
        className="fixed bottom-0 left-0 right-0 bg-white border-t px-4 py-2"
        style={{ borderColor: '#E5E7EB' }}
      >
        <div className="flex items-center justify-between">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <Button
                key={item.id}
                variant="ghost"
                size="sm"
                onClick={() => onSectionChange(item.id)}
                className={`flex flex-col items-center gap-1 p-2 rounded-lg ${
                  isActive ? 'bg-blue-50' : ''
                }`}
              >
                <Icon 
                  size={20} 
                  style={{ color: isActive ? '#1A73E8' : '#6B7280' }}
                />
                <span 
                  style={{ 
                    fontSize: '10px', 
                    color: isActive ? '#1A73E8' : '#6B7280' 
                  }}
                >
                  {item.label}
                </span>
              </Button>
            );
          })}
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-20 right-4">
        <Drawer>
          <DrawerTrigger asChild>
            <Button
              size="lg"
              className="rounded-full w-14 h-14 shadow-lg"
              style={{ backgroundColor: '#1A73E8' }}
            >
              <Plus size={24} color="white" />
            </Button>
          </DrawerTrigger>
          <DrawerContent>
            <div className="p-6 space-y-4">
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
                Create
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                <Button
                  variant="outline"
                  className="h-20 flex flex-col items-center gap-2"
                  onClick={handleCreatePost}
                >
                  <MessageCircle size={24} style={{ color: '#1A73E8' }} />
                  <span style={{ fontSize: '12px' }}>Post</span>
                </Button>
                
                <Button
                  variant="outline"
                  className="h-20 flex flex-col items-center gap-2"
                  onClick={() => onSectionChange('communities')}
                >
                  <Hash size={24} style={{ color: '#1A73E8' }} />
                  <span style={{ fontSize: '12px' }}>Community</span>
                </Button>
                
                <Button
                  variant="outline"
                  className="h-20 flex flex-col items-center gap-2"
                  onClick={() => {
                    onSectionChange('jobs');
                    toast.success('Job posting coming soon! 💼');
                  }}
                >
                  <Briefcase size={24} style={{ color: '#1A73E8' }} />
                  <span style={{ fontSize: '12px' }}>Job</span>
                </Button>
                
                <Button
                  variant="outline"
                  className="h-20 flex flex-col items-center gap-2"
                  onClick={() => {
                    onSectionChange('Marketplace');
                    toast.success('Scheme suggestion coming soon! 📋');
                  }}
                >
                  <FileText size={24} style={{ color: '#1A73E8' }} />
                  <span style={{ fontSize: '12px' }}>Scheme</span>
                </Button>
              </div>

              {/* Quick Navigation */}
              <div className="border-t pt-4" style={{ borderColor: '#E5E7EB' }}>
                <h4 style={{ fontSize: '15px', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>
                  Quick Access
                </h4>
                <div className="space-y-2">
                  {additionalMenuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeSection === item.id;
                    
                    return (
                      <Button
                        key={item.id}
                        variant="ghost"
                        className={`w-full justify-start ${
                          isActive ? 'bg-blue-50 text-blue-600' : ''
                        }`}
                        onClick={() => onSectionChange(item.id)}
                      >
                        <Icon 
                          size={20} 
                          className="mr-3" 
                          style={{ color: isActive ? '#1A73E8' : '#6B7280' }}
                        />
                        <span style={{ 
                          fontSize: '15px',
                          color: isActive ? '#1A73E8' : '#111827'
                        }}>
                          {item.label}
                        </span>
                      </Button>
                    );
                  })}
                </div>
              </div>
            </div>
          </DrawerContent>
        </Drawer>
      </div>
    </>
  );
}