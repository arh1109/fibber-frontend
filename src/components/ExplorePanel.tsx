import React, { useState } from 'react';
import { Search, TrendingUp, Users, Plus, Hash, MapPin } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface ExplorePanelProps {
  onProfileClick: (user: any) => void;
  onTrendClick: (trend: string) => void;
  onSectionChange: (section: string) => void;
}

export function ExplorePanel({ onProfileClick, onTrendClick, onSectionChange }: ExplorePanelProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [followedUsers, setFollowedUsers] = useState<Set<string>>(new Set());

  const trendingInUsa = [
    { hashtag: '#StartupUSA', posts: '12.5k', category: 'Business' },
    { hashtag: '#Chandrayaan3', posts: '8.2k', category: 'Technology' },
    { hashtag: '#Trump', posts: '6.9k', category: 'Politics' },
    { hashtag: '#AI', posts: '4.1k', category: 'Technology' },
    { hashtag: '#HurricaneHelene', posts: '3.8k', category: 'Weather' },
    { hashtag: '#DigitalUSA', posts: '2.9k', category: 'Technology' },
    { hashtag: '#MadeInAmerica', posts: '2.1k', category: 'Business' },
    { hashtag: '#ClimateChange', posts: '1.8k', category: 'Environment' },
    { hashtag: '#AmericanFood', posts: '1.5k', category: 'Culture' },
    { hashtag: '#Hollywood', posts: '1.2k', category: 'Entertainment' }
  ];

  const suggestedPeople = [
    {
      id: '1',
      name: 'Sarah Yoo',
      handle: '@sarah',
      bio: 'Ceo founder building Blueland 🚀',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
      followers: '2.3k',
      verified: true
    },
    {
      id: '2',
      name: 'James Carter',
      handle: '@james',
      bio: 'Dreamer ✨ | Culture & travel posts',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=40&h=40&fit=crop&crop=face',
      followers: '1.8k',
      verified: false
    },
    {
      id: '3',
      name: 'Michael Lee',
      handle: '@michael',
      bio: 'Building sustainable tech solutions',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
      followers: '956',
      verified: false
    }
  ];

  const suggestedCommunities = [
    {
      id: '1',
      name: 'Startup Founders USA',
      description: 'Discuss ideas, funding, and growth',
      members: '12.5k',
      avatar: '🚀',
      category: 'Business'
    },
    {
      id: '2',
      name: 'Pensacola Weather Updates', 
      description: 'Daily weather & alerts',
      members: '8.9k',
      avatar: '🌦️',
      category: 'Local'
    },
    {
      id: '3',
      name: 'Music Lovers',
      description: 'For fans of independent artists',
      members: '5.2k',
      avatar: '🎵',
      category: 'Music'
    }
  ];

  const handleFollow = (userId: string) => {
    const newFollowed = new Set(followedUsers);
    if (newFollowed.has(userId)) {
      newFollowed.delete(userId);
    } else {
      newFollowed.add(userId);
    }
    setFollowedUsers(newFollowed);
  };

  const handleTrendClick = (hashtag: string) => {
    onTrendClick(hashtag);
    onSectionChange('feed'); // Switch to feed to show filtered results
  };

  return (
    <div className="h-full bg-white border-l p-6 overflow-y-auto" style={{ borderColor: '#E5E7EB' }}>
      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search 
            size={18} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2" 
            style={{ color: '#6B7280' }}
          />
          <Input
            type="text"
            placeholder="Search Mera Pradesh..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 rounded-full border-gray-200"
            style={{ 
              backgroundColor: '#F9FAFB',
              borderColor: '#E5E7EB',
              fontSize: '15px'
            }}
          />
        </div>
      </div>

      {/* Trending in India */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp size={16} style={{ color: '#1A73E8' }} />
            <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
              Trending in India
            </h3>
            <span style={{ fontSize: '12px' }}>🇮🇳</span>
          </div>
        </div>
        
        <div className="space-y-2">
          {trendingInUsa.slice(0, 7).map((trend, index) => (
            <button
              key={index}
              onClick={() => handleTrendClick(trend.hashtag)}
              className="w-full p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors text-left"
              style={{ backgroundColor: index % 2 === 0 ? '#FAFAFA' : 'transparent' }}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Hash size={12} style={{ color: '#1A73E8' }} />
                    <span 
                      className="font-medium text-blue-600"
                      style={{ color: '#1A73E8', fontSize: '14px' }}
                    >
                      {trend.hashtag.slice(1)}
                    </span>
                  </div>
                  <p style={{ fontSize: '12px', color: '#6B7280' }}>
                    {trend.posts} posts • {trend.category}
                  </p>
                </div>
                <div className="text-right">
                  <p style={{ fontSize: '12px', fontWeight: '600', color: '#111827' }}>
                    #{index + 1}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          className="w-full mt-3 text-blue-600 hover:bg-blue-50"
          style={{ color: '#1A73E8' }}
        >
          Show more trends
        </Button>
      </div>

      <Tabs defaultValue="people" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 bg-gray-50" style={{ backgroundColor: '#F9FAFB' }}>
          <TabsTrigger value="people" style={{ fontSize: '12px' }}>People</TabsTrigger>
          <TabsTrigger value="communities" style={{ fontSize: '12px' }}>Communities</TabsTrigger>
        </TabsList>

        <TabsContent value="people" className="space-y-4">
          {/* Suggested People */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Users size={16} style={{ color: '#1A73E8' }} />
              <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                Suggested for you
              </h3>
            </div>
            
            <div className="space-y-3">
              {suggestedPeople.map((person) => (
                <div 
                  key={person.id}
                  className="p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  style={{ backgroundColor: '#FAFAFA' }}
                >
                  <div className="flex items-start gap-3">
                    <div className="relative">
                      <Avatar 
                        className="w-10 h-10 cursor-pointer"
                        onClick={() => onProfileClick(person)}
                      >
                        <AvatarImage src={person.avatar} />
                        <AvatarFallback>{person.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      {person.verified && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs">✓</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div 
                        className="cursor-pointer"
                        onClick={() => onProfileClick(person)}
                      >
                        <div className="flex items-center gap-1">
                          <h4 style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                            {person.name}
                          </h4>
                          {person.verified && (
                            <span style={{ color: '#1A73E8', fontSize: '12px' }}>✓</span>
                          )}
                        </div>
                        <p style={{ fontSize: '12px', color: '#6B7280' }}>
                          {person.handle}
                        </p>
                        <p 
                          className="mt-1 text-sm truncate"
                          style={{ fontSize: '12px', color: '#6B7280' }}
                        >
                          {person.bio}
                        </p>
                        <p style={{ fontSize: '12px', color: '#6B7280' }}>
                          {person.followers} followers
                        </p>
                      </div>
                      
                      <Button
                        size="sm"
                        variant={followedUsers.has(person.id) ? "outline" : "default"}
                        onClick={() => handleFollow(person.id)}
                        className="mt-2 rounded-full text-xs px-4"
                        style={{ 
                          backgroundColor: followedUsers.has(person.id) ? 'transparent' : '#1A73E8',
                          color: followedUsers.has(person.id) ? '#1A73E8' : 'white',
                          fontSize: '12px'
                        }}
                      >
                        {followedUsers.has(person.id) ? 'Following' : 'Follow'}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="communities" className="space-y-4">
          {/* Suggested Communities */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Hash size={16} style={{ color: '#1A73E8' }} />
              <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                Suggested Communities
              </h3>
            </div>
            
            <div className="space-y-3">
              {suggestedCommunities.map((community) => (
                <div 
                  key={community.id}
                  className="p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors border"
                  style={{ backgroundColor: '#FAFAFA', borderColor: '#E5E7EB' }}
                  onClick={() => onSectionChange('communities')}
                >
                  <div className="flex items-start gap-3">
                    <div 
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: '#EBF4FF' }}
                    >
                      <span style={{ fontSize: '18px' }}>{community.avatar}</span>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h4 style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                        {community.name}
                      </h4>
                      <p 
                        className="mt-1"
                        style={{ fontSize: '12px', color: '#6B7280' }}
                      >
                        {community.description}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge 
                          variant="secondary" 
                          style={{ fontSize: '10px' }}
                        >
                          {community.category}
                        </Badge>
                        <span style={{ fontSize: '12px', color: '#6B7280' }}>
                          {community.members} members
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              className="w-full mt-3 text-blue-600 hover:bg-blue-50"
              style={{ color: '#1A73E8' }}
              onClick={() => onSectionChange('communities')}
            >
              Explore all communities
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}