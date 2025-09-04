import React, { useState } from 'react';
import { Search, Plus, Users, Hash, Globe, Lock, ArrowLeft, MoreHorizontal, Settings, Crown, CheckCircle } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { PostCard } from './PostCard';
import { PostComposer } from './PostComposer';
import { toast } from 'sonner@2.0.3';

interface CommunitiesProps {
  selectedCommunity: any;
  onCommunitySelect: (community: any) => void;
}

export function Communities({ selectedCommunity, onCommunitySelect }: CommunitiesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [joinedCommunities, setJoinedCommunities] = useState<Set<string>>(new Set(['1', '3']));
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [communities, setCommunities] = useState([
    {
      id: '1',
      name: 'Startup Founders',
      description: 'Connect with fellow entrepreneurs, discuss funding opportunities, share growth strategies, and build the future of Indian startups together.',
      avatar: '🚀',
      banner: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=200&fit=crop',
      members: 12500,
      posts: 3400,
      category: 'Business',
      privacy: 'public',
      isOwner: false,
      location: 'San Francisco, USA',
      pincode: '',
      rules: [
        'Be respectful and constructive',
        'No spam or self-promotion without context',
        'Share relevant startup content only',
        'Help fellow entrepreneurs grow'
      ]
    },
    {
      id: '2',
      name: 'Pune Weather Updates',
      description: 'Stay updated with daily weather forecasts, alerts, and community discussions about Pune\'s weather patterns.',
      avatar: '🌦️',
      banner: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&h=200&fit=crop',
      members: 8900,
      posts: 1200,
      category: 'Local',
      privacy: 'public',
      isOwner: false,
      location: 'Pensacola, USA',
      pincode: '411001',
      rules: [
        'Share accurate weather information',
        'Include location for local updates',
        'Be helpful to fellow Puneites'
      ]
    },
    {
      id: '3',
      name: 'Music Lovers',
      description: 'Discover and share amazing independent music from indie artists. From fusion to folk, discover your next favorite song.',
      avatar: '🎵',
      banner: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=200&fit=crop',
      members: 5200,
      posts: 890,
      category: 'Music',
      privacy: 'public',
      isOwner: true,
      location: 'New York, USA',
      pincode: '400001',
      rules: [
        'Share only independent music',
        'Credit artists properly',
        'Engage with fellow music lovers',
        'Support indie artists'
      ]
    },
    {
      id: '4',
      name: 'Boston Tech Meetups',
      description: 'Weekly tech meetups, coding sessions, and networking events for developers in Boston.',
      avatar: '💻',
      banner: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=200&fit=crop',
      members: 15600,
      posts: 5200,
      category: 'Technology',
      privacy: 'public',
      isOwner: false,
      location: 'Boston, USA',
      pincode: '560001',
      rules: [
        'Share tech-related content only',
        'Respect all skill levels',
        'Share knowledge freely',
        'No job postings without permission'
      ]
    },
    {
      id: '5',
      name: 'Chicago Foodies Network',
      description: 'Discover the best food spots in Chicago Illinois. Share reviews, recommendations, and food experiences.',
      avatar: '🍛',
      banner: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=200&fit=crop',
      members: 23400,
      posts: 8900,
      category: 'Food',
      privacy: 'public',
      isOwner: false,
      location: 'Chicago, USA',
      pincode: '110001',
      rules: [
        'Share genuine food experiences',
        'Include location and prices',
        'Be respectful of all cuisines',
        'No fake reviews'
      ]
    }
  ]);

  const [newCommunity, setNewCommunity] = useState({
    name: '',
    description: '',
    privacy: 'public',
    category: 'General',
    location: '',
    pincode: '',
    avatar: '🏛️',
    rules: ['Be respectful and constructive', 'Stay on topic', 'Help fellow members']
  });

  const categoryOptions = [
    'General', 'Business', 'Technology', 'Music', 'Food', 'Travel', 
    'Sports', 'Education', 'Health', 'Local', 'Entertainment', 'Art'
  ];

  const emojiOptions = [
    '🏛️', '🚀', '💻', '🎵', '🍛', '✈️', '⚽', '📚', '🏥', '🌟', '🎬', '🎨',
    '🌦️', '🏢', '🎯', '💡', '🔬', '🎪', '🏆', '📱', '🌱', '🎭', '📸', '🎲'
  ];

  const communityPosts = [
    {
      id: 1,
      user: {
        name: 'Sarah Yoo',
        handle: '@aman',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
        bio: 'Ceo founder building Blueland'
      },
      content: "Just closed our Series A! 🎉 Here's what I learned about fundraising in USA's startup ecosystem. Happy to share insights with fellow founders.",
      hashtags: ['#Startup', '#SeriesA', '#Fundraising'],
      timestamp: '2h',
      likes: 45,
      reposts: 12,
      replies: 18,
      isLiked: false,
      isReposted: false,
      communityId: '1',
      communityName: 'Startup Founders'
    },
    {
      id: 2,
      user: {
        name: 'James',
        handle: '@jneha',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=40&h=40&fit=crop&crop=face',
        bio: 'Dreamer ✨ | Culture & travel posts'
      },
      content: "Found this amazing indie artist from New Orleans! 🎶 Her fusion of classical and contemporary is mind-blowing. Link in comments.",
      media: ['https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&h=300&fit=crop'],
      hashtags: ['#IndieMusic', '#NewOrleans', '#Fusion'],
      timestamp: '4h',
      likes: 28,
      reposts: 6,
      replies: 12,
      isLiked: true,
      isReposted: false,
      communityId: '3',
      communityName: 'Indie Music Lovers'
    }
  ];

  const handleJoinCommunity = (communityId: string) => {
    const newJoined = new Set(joinedCommunities);
    if (newJoined.has(communityId)) {
      newJoined.delete(communityId);
      toast.success('Left community successfully');
    } else {
      newJoined.add(communityId);
      toast.success('Joined community successfully');
    }
    setJoinedCommunities(newJoined);
  };

  const handleCreateCommunity = () => {
    if (!newCommunity.name.trim()) {
      toast.error('Community name is required');
      return;
    }
    if (!newCommunity.description.trim()) {
      toast.error('Community description is required');
      return;
    }
    if (!newCommunity.location.trim()) {
      toast.error('Location is required');
      return;
    }

    const communityId = Date.now().toString();
    const createdCommunity = {
      id: communityId,
      name: newCommunity.name,
      description: newCommunity.description,
      avatar: newCommunity.avatar,
      banner: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=200&fit=crop',
      members: 1,
      posts: 0,
      category: newCommunity.category,
      privacy: newCommunity.privacy,
      isOwner: true,
      location: newCommunity.location,
      pincode: newCommunity.pincode,
      rules: newCommunity.rules
    };

    setCommunities(prev => [createdCommunity, ...prev]);
    setJoinedCommunities(prev => new Set([...prev, communityId]));
    setShowCreateDialog(false);
    setNewCommunity({
      name: '',
      description: '',
      privacy: 'public',
      category: 'General',
      location: '',
      pincode: '',
      avatar: '🏛️',
      rules: ['Be respectful and constructive', 'Stay on topic', 'Help fellow members']
    });
    
    toast.success('Community created successfully! 🎉');
  };

  const handleRuleChange = (index: number, value: string) => {
    const updatedRules = [...newCommunity.rules];
    updatedRules[index] = value;
    setNewCommunity({ ...newCommunity, rules: updatedRules });
  };

  const addRule = () => {
    if (newCommunity.rules.length < 6) {
      setNewCommunity({
        ...newCommunity,
        rules: [...newCommunity.rules, '']
      });
    }
  };

  const removeRule = (index: number) => {
    if (newCommunity.rules.length > 1) {
      const updatedRules = newCommunity.rules.filter((_, i) => i !== index);
      setNewCommunity({ ...newCommunity, rules: updatedRules });
    }
  };

  if (selectedCommunity) {
    const community = communities.find(c => c.id === selectedCommunity.id) || selectedCommunity;
    const isJoined = joinedCommunities.has(community.id);
    const communitySpecificPosts = communityPosts.filter(post => post.communityId === community.id);

    return (
      <div className="max-w-4xl mx-auto">
        {/* Community Header */}
        <div className="relative">
          {/* Banner */}
          <div 
            className="h-48 bg-gradient-to-r from-blue-400 to-purple-500 rounded-t-2xl"
            style={{
              backgroundImage: `url(${community.banner})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
          
          {/* Back Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onCommunitySelect(null)}
            className="absolute top-4 left-4 bg-black/20 hover:bg-black/30 text-white rounded-full p-2"
          >
            <ArrowLeft size={20} />
          </Button>

          {/* Community Avatar */}
          <div className="absolute -bottom-16 left-6">
            <div 
              className="w-32 h-32 rounded-full border-4 border-white flex items-center justify-center text-6xl"
              style={{ backgroundColor: '#EBF4FF' }}
            >
              {community.avatar}
            </div>
          </div>

          {/* Actions */}
          <div className="absolute bottom-4 right-4 flex gap-2">
            {community.isOwner && (
              <Button variant="outline" size="sm" className="rounded-full bg-white/80">
                <Settings size={16} />
              </Button>
            )}
            <Button variant="outline" size="sm" className="rounded-full bg-white/80">
              <MoreHorizontal size={16} />
            </Button>
          </div>
        </div>

        {/* Community Info */}
        <div 
          className="bg-white p-6 pt-20 rounded-b-2xl shadow-sm border mb-4"
          style={{ 
            backgroundColor: '#FFFFFF',
            borderColor: '#E5E7EB',
            boxShadow: '0 6px 20px rgba(17,24,39,0.06)'
          }}
        >
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 style={{ fontSize: '22px', fontWeight: 'bold', color: '#111827' }}>
                  {community.name}
                </h1>
                {community.isOwner && (
                  <Crown size={20} style={{ color: '#F59E0B' }} />
                )}
                <div className="flex items-center gap-1">
                  {community.privacy === 'public' ? (
                    <Globe size={16} style={{ color: '#6B7280' }} />
                  ) : (
                    <Lock size={16} style={{ color: '#6B7280' }} />
                  )}
                  <span style={{ fontSize: '12px', color: '#6B7280' }}>
                    {community.privacy}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="secondary" style={{ fontSize: '12px' }}>
                  {community.category}
                </Badge>
                {community.location && (
                  <div className="flex items-center gap-1">
                    <span style={{ fontSize: '12px', color: '#6B7280' }}>
                      📍 {community.location}
                    </span>
                    {community.pincode && (
                      <Badge variant="outline" style={{ fontSize: '10px' }}>
                        {community.pincode}
                      </Badge>
                    )}
                  </div>
                )}
              </div>
            </div>
            
            <Button
              onClick={() => handleJoinCommunity(community.id)}
              className="rounded-full"
              variant={isJoined ? "outline" : "default"}
              style={{ 
                backgroundColor: isJoined ? 'transparent' : '#1A73E8',
                color: isJoined ? '#1A73E8' : 'white',
                borderColor: isJoined ? '#1A73E8' : 'transparent',
                fontSize: '15px'
              }}
            >
              {isJoined ? 'Joined ✓' : 'Join Community'}
            </Button>
          </div>

          <p className="mb-4" style={{ fontSize: '15px', color: '#111827', lineHeight: '1.5' }}>
            {community.description}
          </p>

          {/* Stats */}
          <div className="flex gap-6 mb-4">
            <div>
              <span style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                {community.members.toLocaleString()}
              </span>
              <span style={{ fontSize: '15px', color: '#6B7280', marginLeft: '4px' }}>
                members
              </span>
            </div>
            <div>
              <span style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                {community.posts.toLocaleString()}
              </span>
              <span style={{ fontSize: '15px', color: '#6B7280', marginLeft: '4px' }}>
                posts
              </span>
            </div>
          </div>
        </div>

        {/* Community Content */}
        <Tabs defaultValue="posts" className="space-y-4">
          <div 
            className="bg-white rounded-2xl border"
            style={{ borderColor: '#E5E7EB' }}
          >
            <TabsList className="grid w-full grid-cols-3 bg-transparent border-b" style={{ borderColor: '#E5E7EB' }}>
              <TabsTrigger value="posts" style={{ fontSize: '15px' }}>Posts</TabsTrigger>
              <TabsTrigger value="about" style={{ fontSize: '15px' }}>About</TabsTrigger>
              <TabsTrigger value="members" style={{ fontSize: '15px' }}>Members</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="posts" className="space-y-4">
            {isJoined && (
              <PostComposer 
                onPost={() => {}} 
                placeholder={`Share something with ${community.name}...`}
                community={community}
              />
            )}
            
            {communitySpecificPosts.length > 0 ? (
              communitySpecificPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onLike={() => {}}
                  onRepost={() => {}}
                  onProfileClick={() => {}}
                  showCommunity={false}
                />
              ))
            ) : (
              <div className="text-center py-12 bg-white rounded-2xl">
                <Hash size={48} className="mx-auto mb-4 text-gray-300" />
                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
                  No posts yet
                </h3>
                <p style={{ fontSize: '15px', color: '#6B7280' }}>
                  {isJoined ? 'Be the first to post in this community!' : 'Join to see and create posts'}
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="about" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle style={{ fontSize: '18px' }}>Community Rules</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {community.rules.map((rule, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span 
                      className="w-6 h-6 rounded-full flex items-center justify-center text-white text-sm"
                      style={{ backgroundColor: '#1A73E8', fontSize: '12px' }}
                    >
                      {index + 1}
                    </span>
                    <p style={{ fontSize: '15px', color: '#111827' }}>
                      {rule}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="members" className="space-y-4">
            <div className="text-center py-12 bg-white rounded-2xl">
              <Users size={48} className="mx-auto mb-4 text-gray-300" />
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
                Members list coming soon
              </h3>
              <p style={{ fontSize: '15px', color: '#6B7280' }}>
                We're working on member discovery features
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 'bold', color: '#111827' }}>
            Communities
          </h1>
          <p style={{ fontSize: '15px', color: '#6B7280' }}>
            Discover and join communities that match your interests
          </p>
        </div>
        
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogTrigger asChild>
            <Button 
              className="rounded-full"
              style={{ backgroundColor: '#1A73E8', fontSize: '15px' }}
            >
              <Plus size={16} className="mr-2" />
              Create Community
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Community</DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                    Community Name *
                  </Label>
                  <Input
                    value={newCommunity.name}
                    onChange={(e) => setNewCommunity({...newCommunity, name: e.target.value})}
                    placeholder="Enter community name"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                    Category
                  </Label>
                  <select
                    value={newCommunity.category}
                    onChange={(e) => setNewCommunity({...newCommunity, category: e.target.value})}
                    className="w-full mt-1 p-2 border rounded-lg"
                    style={{ borderColor: '#E5E7EB', fontSize: '15px' }}
                  >
                    {categoryOptions.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Avatar Selection */}
              <div>
                <Label style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                  Community Avatar
                </Label>
                <div className="grid grid-cols-12 gap-2 mt-2">
                  {emojiOptions.map(emoji => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setNewCommunity({...newCommunity, avatar: emoji})}
                      className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl hover:bg-gray-100 ${
                        newCommunity.avatar === emoji ? 'bg-blue-100 ring-2 ring-blue-500' : ''
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <Label style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                  Description *
                </Label>
                <Textarea
                  value={newCommunity.description}
                  onChange={(e) => setNewCommunity({...newCommunity, description: e.target.value})}
                  placeholder="Describe your community"
                  className="mt-1"
                  rows={3}
                />
              </div>

              {/* Location */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                    Location *
                  </Label>
                  <Input
                    value={newCommunity.location}
                    onChange={(e) => setNewCommunity({...newCommunity, location: e.target.value})}
                    placeholder="e.g., Bangalore, Karnataka"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                    Pincode (Optional)
                  </Label>
                  <Input
                    value={newCommunity.pincode}
                    onChange={(e) => setNewCommunity({...newCommunity, pincode: e.target.value})}
                    placeholder="e.g., 560001"
                    className="mt-1"
                  />
                </div>
              </div>

              {/* Privacy */}
              <div>
                <Label style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                  Privacy
                </Label>
                <RadioGroup 
                  value={newCommunity.privacy} 
                  onValueChange={(value) => setNewCommunity({...newCommunity, privacy: value})}
                  className="mt-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="public" id="public" />
                    <Label htmlFor="public" className="flex items-center gap-2">
                      <Globe size={16} />
                      Public - Anyone can join and see posts
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="private" id="private" />
                    <Label htmlFor="private" className="flex items-center gap-2">
                      <Lock size={16} />
                      Private - Approval required to join
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Community Rules */}
              <div>
                <Label style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                  Community Rules
                </Label>
                <div className="space-y-2 mt-2">
                  {newCommunity.rules.map((rule, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={rule}
                        onChange={(e) => handleRuleChange(index, e.target.value)}
                        placeholder={`Rule ${index + 1}`}
                        className="flex-1"
                      />
                      {newCommunity.rules.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeRule(index)}
                          className="px-3"
                        >
                          ×
                        </Button>
                      )}
                    </div>
                  ))}
                  {newCommunity.rules.length < 6 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={addRule}
                      className="mt-2"
                    >
                      + Add Rule
                    </Button>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => setShowCreateDialog(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleCreateCommunity}
                  className="flex-1"
                  style={{ backgroundColor: '#1A73E8' }}
                >
                  <CheckCircle size={16} className="mr-2" />
                  Create Community
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filters */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search 
            size={18} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2" 
            style={{ color: '#6B7280' }}
          />
          <Input
            type="text"
            placeholder="Search communities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 rounded-full"
            style={{ fontSize: '15px' }}
          />
        </div>
      </div>

      {/* Communities Tabs */}
      <Tabs defaultValue="discover" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 bg-gray-50" style={{ backgroundColor: '#F9FAFB' }}>
          <TabsTrigger value="discover" style={{ fontSize: '15px' }}>Discover</TabsTrigger>
          <TabsTrigger value="joined" style={{ fontSize: '15px' }}>
            My Communities ({joinedCommunities.size})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="discover" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {communities
              .filter(community => 
                community.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                community.description.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .map((community) => (
              <Card 
                key={community.id} 
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => onCommunitySelect(community)}
              >
                <div className="relative">
                  <div 
                    className="h-24 rounded-t-lg"
                    style={{
                      backgroundImage: `url(${community.banner})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  />
                  <div 
                    className="absolute -bottom-6 left-4 w-12 h-12 rounded-full flex items-center justify-center text-2xl border-2 border-white"
                    style={{ backgroundColor: '#EBF4FF' }}
                  >
                    {community.avatar}
                  </div>
                </div>
                
                <CardContent className="pt-8 pb-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                        {community.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" style={{ fontSize: '10px' }}>
                          {community.category}
                        </Badge>
                        {community.location && (
                          <div className="flex items-center gap-1">
                            <span style={{ fontSize: '10px', color: '#6B7280' }}>
                              📍 {community.location}
                            </span>
                            {community.pincode && (
                              <Badge variant="outline" style={{ fontSize: '8px' }}>
                                {community.pincode}
                              </Badge>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {community.privacy === 'public' ? (
                        <Globe size={14} style={{ color: '#6B7280' }} />
                      ) : (
                        <Lock size={14} style={{ color: '#6B7280' }} />
                      )}
                    </div>
                  </div>
                  
                  <p 
                    className="mb-3 line-clamp-2"
                    style={{ fontSize: '12px', color: '#6B7280' }}
                  >
                    {community.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span style={{ fontSize: '12px', color: '#6B7280' }}>
                        <Users size={12} className="inline mr-1" />
                        {community.members.toLocaleString()}
                      </span>
                      <span style={{ fontSize: '12px', color: '#6B7280' }}>
                        {community.posts.toLocaleString()} posts
                      </span>
                    </div>
                    
                    <Button
                      size="sm"
                      variant={joinedCommunities.has(community.id) ? "outline" : "default"}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleJoinCommunity(community.id);
                      }}
                      className="rounded-full text-xs"
                      style={{ 
                        backgroundColor: joinedCommunities.has(community.id) ? 'transparent' : '#1A73E8',
                        color: joinedCommunities.has(community.id) ? '#1A73E8' : 'white',
                        fontSize: '12px'
                      }}
                    >
                      {joinedCommunities.has(community.id) ? 'Joined' : 'Join'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="joined" className="space-y-4">
          {joinedCommunities.size === 0 ? (
            <div className="text-center py-12">
              <Hash size={48} className="mx-auto mb-4 text-gray-300" />
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
                No communities joined yet
              </h3>
              <p style={{ fontSize: '15px', color: '#6B7280' }}>
                Discover and join communities that interest you
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {communities
                .filter(community => joinedCommunities.has(community.id))
                .map((community) => (
                  <Card 
                    key={community.id} 
                    className="hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => onCommunitySelect(community)}
                  >
                    <div className="relative">
                      <div 
                        className="h-24 rounded-t-lg"
                        style={{
                          backgroundImage: `url(${community.banner})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center'
                        }}
                      />
                      <div 
                        className="absolute -bottom-6 left-4 w-12 h-12 rounded-full flex items-center justify-center text-2xl border-2 border-white"
                        style={{ backgroundColor: '#EBF4FF' }}
                      >
                        {community.avatar}
                      </div>
                      {community.isOwner && (
                        <div className="absolute top-2 right-2">
                          <Badge 
                            variant="secondary" 
                            className="bg-yellow-100 text-yellow-800"
                            style={{ fontSize: '10px' }}
                          >
                            <Crown size={10} className="mr-1" />
                            Owner
                          </Badge>
                        </div>
                      )}
                    </div>
                    
                    <CardContent className="pt-8 pb-4">
                      <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                        {community.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        {community.location && (
                          <span style={{ fontSize: '10px', color: '#6B7280' }}>
                            📍 {community.location}
                          </span>
                        )}
                        {community.pincode && (
                          <Badge variant="outline" style={{ fontSize: '8px' }}>
                            {community.pincode}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-4 mt-2">
                        <span style={{ fontSize: '12px', color: '#6B7280' }}>
                          <Users size={12} className="inline mr-1" />
                          {community.members.toLocaleString()}
                        </span>
                        <span style={{ fontSize: '12px', color: '#6B7280' }}>
                          {community.posts.toLocaleString()} posts
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}