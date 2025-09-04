import React, { useState } from 'react';
import { ArrowLeft, Settings, MoreHorizontal, Calendar, MapPin, Link, Edit, Camera, UserPlus, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent } from './ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { PostCard } from './PostCard';

interface ProfileProps {
  user?: any;
  onBack?: () => void;
}

export function Profile({ user, onBack }: ProfileProps) {
  const [isFollowing, setIsFollowing] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editForm, setEditForm] = useState({
    name: '',
    bio: '',
    location: '',
    pincode: '',
    website: ''
  });

  // Enhanced user data with pincodes
  const currentUser = {
    id: 'current',
    name: 'Noah Davis',
    handle: '@noah_davis',
    bio: 'Product Manager at Amazon Pharmacy 🛒 | Building the future of e-commerce in USA | Philadelphia enthusiast',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face',
    coverPhoto: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=300&fit=crop',
    followers: 2847,
    following: 456,
    posts: 142,
    location: 'Philadelphia, USA',
    pincode: '560034',
    website: 'https://noahdavis.dev',
    joinedDate: 'March 2023',
    verified: true,
    stats: {
      totalLikes: 15420,
      totalReposts: 892,
      profileViews: 23150
    }
  };

  const sampleUsers = {
    'sarah': {
      id: 'sarah',
      name: 'Sarah Yoo',
      handle: '@sarah',
      bio: 'Ceo founder building Blueland 🚀 | Shark Tank | Snapette Co-Founder',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=face',
      coverPhoto: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=300&fit=crop',
      followers: 156000,
      following: 892,
      posts: 234,
      location: 'Los Angeles, USA',
      pincode: '122001',
      website: 'https://sarahofficial.com',
      joinedDate: 'January 2021',
      verified: true,
      stats: {
        totalLikes: 892340,
        totalReposts: 45230,
        profileViews: 2456000
      }
    },
    'james': {
      id: 'james',
      name: 'James Carter',
      handle: '@james',
      bio: 'Dreamer ✨ | Travel blogger | Culture enthusiast | Exploring USA one city at a time',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=120&h=120&fit=crop&crop=face',
      coverPhoto: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=300&fit=crop',
      followers: 8420,
      following: 1250,
      posts: 89,
      location: 'Miami, Florida',
      pincode: '500034',
      website: 'https://jamestravels.blog',
      joinedDate: 'June 2022',
      verified: false,
      stats: {
        totalLikes: 45230,
        totalReposts: 2340,
        profileViews: 156000
      }
    },
    'michael': {
      id: 'michael',
      name: 'Michael Lee',
      handle: '@michael',
      bio: 'Building sustainable tech solutions 🌱 | Climate activist | Harvard Alum',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face',
      coverPhoto: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=300&fit=crop',
      followers: 12500,
      following: 756,
      posts: 156,
      location: 'Boston, USA',
      pincode: '400076',
      website: 'https://sustaintech.com',
      joinedDate: 'September 2021',
      verified: true,
      stats: {
        totalLikes: 123450,
        totalReposts: 8920,
        profileViews: 345000
      }
    }
  };

  const profileData = user === 'current' ? currentUser : (sampleUsers[user?.id || user] || sampleUsers.sarah);
  const isCurrentUser = user === 'current';

  const userPosts = [
    {
      id: 1,
      user: profileData,
      content: isCurrentUser 
        ? "Excited to share that our team just launched a new feature! 🚀 Building products that millions of Americans use daily is incredibly rewarding."
        : "Why American startups need better visibility 👀 The ecosystem is growing but discovery remains a challenge.",
      hashtags: ['#ProductManagement', '#Startup', '#USA'],
      timestamp: '2h',
      likes: 89,
      reposts: 23,
      replies: 12,
      isLiked: false,
      isReposted: false
    },
    {
      id: 2,
      user: profileData,
      content: isCurrentUser
        ? "Philadelphia weather today ☀️ Perfect for our team outing to FDR Park. Sometimes the best ideas come outside the office!"
        : "Building in public is scary but rewarding. Here's what I learned in my first year as a founder.",
      media: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop'],
      hashtags: ['#Philadelphia', '#TeamCulture'],
      timestamp: '1d',
      likes: 156,
      reposts: 34,
      replies: 28,
      isLiked: true,
      isReposted: false
    }
  ];

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  const handleEditProfile = () => {
    setEditForm({
      name: profileData.name,
      bio: profileData.bio,
      location: profileData.location,
      pincode: profileData.pincode,
      website: profileData.website
    });
    setShowEditDialog(true);
  };

  const handleSaveProfile = () => {
    // In a real app, this would update the profile
    setShowEditDialog(false);
  };

  const formatCount = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    }
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header with Back Button */}
      {onBack && (
        <div className="flex items-center gap-4 p-4 border-b" style={{ borderColor: '#E5E7EB' }}>
          <Button variant="ghost" size="sm" onClick={onBack} className="rounded-full">
            <ArrowLeft size={20} />
          </Button>
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
              {profileData.name}
            </h1>
            <p style={{ fontSize: '12px', color: '#6B7280' }}>
              {profileData.posts} posts
            </p>
          </div>
        </div>
      )}

      {/* Cover Photo */}
      <div className="relative">
        <div 
          className="h-48 bg-gradient-to-r from-blue-400 to-purple-500"
          style={{
            backgroundImage: `url(${profileData.coverPhoto})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        
        {/* Edit Cover Button */}
        {isCurrentUser && (
          <Button
            variant="outline"
            size="sm"
            className="absolute top-4 right-4 bg-black/20 hover:bg-black/30 text-white border-white/30"
          >
            <Camera size={16} />
          </Button>
        )}

        {/* Profile Avatar */}
        <div className="absolute -bottom-16 left-6">
          <div className="relative">
            <Avatar className="w-32 h-32 border-4 border-white">
              <AvatarImage src={profileData.avatar} />
              <AvatarFallback>{profileData.name.charAt(0)}</AvatarFallback>
            </Avatar>
            {isCurrentUser && (
              <Button
                variant="outline"
                size="sm"
                className="absolute bottom-2 right-2 rounded-full w-10 h-10 p-0 bg-white"
              >
                <Camera size={16} />
              </Button>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="absolute bottom-4 right-4 flex gap-2">
          {!isCurrentUser ? (
            <>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full bg-white/80"
              >
                <MessageCircle size={16} />
              </Button>
              <Button
                onClick={handleFollow}
                size="sm"
                className="rounded-full"
                variant={isFollowing ? "outline" : "default"}
                style={{ 
                  backgroundColor: isFollowing ? 'transparent' : '#1A73E8',
                  color: isFollowing ? '#1A73E8' : 'white',
                  borderColor: isFollowing ? '#1A73E8' : 'transparent'
                }}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </Button>
            </>
          ) : (
            <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleEditProfile}
                  className="rounded-full bg-white/80"
                >
                  <Edit size={16} className="mr-2" />
                  Edit Profile
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Edit Profile</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                      Name
                    </label>
                    <Input
                      value={editForm.name}
                      onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                      placeholder="Your name"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                      Bio
                    </label>
                    <Textarea
                      value={editForm.bio}
                      onChange={(e) => setEditForm({...editForm, bio: e.target.value})}
                      placeholder="Tell us about yourself"
                      className="mt-1"
                      rows={3}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                      Location
                    </label>
                    <Input
                      value={editForm.location}
                      onChange={(e) => setEditForm({...editForm, location: e.target.value})}
                      placeholder="Your location"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                      Pincode
                    </label>
                    <Input
                      value={editForm.pincode}
                      onChange={(e) => setEditForm({...editForm, pincode: e.target.value})}
                      placeholder="Your pincode"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                      Website
                    </label>
                    <Input
                      value={editForm.website}
                      onChange={(e) => setEditForm({...editForm, website: e.target.value})}
                      placeholder="Your website"
                      className="mt-1"
                    />
                  </div>
                  <div className="flex gap-3">
                    <Button 
                      variant="outline" 
                      onClick={() => setShowEditDialog(false)}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                    <Button 
                      onClick={handleSaveProfile}
                      className="flex-1"
                      style={{ backgroundColor: '#1A73E8' }}
                    >
                      Save Changes
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
          <Button variant="outline" size="sm" className="rounded-full bg-white/80">
            <MoreHorizontal size={16} />
          </Button>
        </div>
      </div>

      {/* Profile Info */}
      <div 
        className="bg-white p-6 pt-20 shadow-sm border"
        style={{ 
          backgroundColor: '#FFFFFF',
          borderColor: '#E5E7EB',
          boxShadow: '0 6px 20px rgba(17,24,39,0.06)'
        }}
      >
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <h1 style={{ fontSize: '22px', fontWeight: 'bold', color: '#111827' }}>
              {profileData.name}
            </h1>
            {profileData.verified && (
              <Badge variant="outline" style={{ color: '#1A73E8', borderColor: '#1A73E8', fontSize: '12px' }}>
                ✓ Verified
              </Badge>
            )}
          </div>
          <p style={{ fontSize: '15px', color: '#6B7280', marginBottom: '8px' }}>
            {profileData.handle}
          </p>
        </div>

        <p className="mb-4" style={{ fontSize: '15px', color: '#111827', lineHeight: '1.6' }}>
          {profileData.bio}
        </p>

        {/* Profile Details */}
        <div className="flex flex-wrap gap-4 mb-4">
          <div className="flex items-center gap-1">
            <MapPin size={14} style={{ color: '#6B7280' }} />
            <span style={{ fontSize: '15px', color: '#6B7280' }}>
              {profileData.location}
            </span>
            <Badge variant="outline" style={{ fontSize: '10px', marginLeft: '4px' }}>
              {profileData.pincode}
            </Badge>
          </div>
          {profileData.website && (
            <div className="flex items-center gap-1">
              <Link size={14} style={{ color: '#6B7280' }} />
              <a 
                href={profileData.website}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '15px', color: '#1A73E8' }}
                className="hover:underline"
              >
                {profileData.website.replace('https://', '')}
              </a>
            </div>
          )}
          <div className="flex items-center gap-1">
            <Calendar size={14} style={{ color: '#6B7280' }} />
            <span style={{ fontSize: '15px', color: '#6B7280' }}>
              Joined {profileData.joinedDate}
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-6 mb-4">
          <div className="text-center">
            <div style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
              {formatCount(profileData.posts)}
            </div>
            <div style={{ fontSize: '12px', color: '#6B7280' }}>
              Posts
            </div>
          </div>
          <div className="text-center cursor-pointer hover:underline">
            <div style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
              {formatCount(profileData.following)}
            </div>
            <div style={{ fontSize: '12px', color: '#6B7280' }}>
              Following
            </div>
          </div>
          <div className="text-center cursor-pointer hover:underline">
            <div style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
              {formatCount(profileData.followers)}
            </div>
            <div style={{ fontSize: '12px', color: '#6B7280' }}>
              Followers
            </div>
          </div>
        </div>

        {/* Analytics for current user */}
        {isCurrentUser && (
          <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg mb-4">
            <div className="text-center">
              <div style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                {formatCount(profileData.stats.totalLikes)}
              </div>
              <div style={{ fontSize: '12px', color: '#6B7280' }}>
                Total Likes
              </div>
            </div>
            <div className="text-center">
              <div style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                {formatCount(profileData.stats.profileViews)}
              </div>
              <div style={{ fontSize: '12px', color: '#6B7280' }}>
                Profile Views
              </div>
            </div>
            <div className="text-center">
              <div style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                {formatCount(profileData.stats.totalReposts)}
              </div>
              <div style={{ fontSize: '12px', color: '#6B7280' }}>
                Total Reposts
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Profile Tabs */}
      <Tabs defaultValue="posts" className="mt-4">
        <div 
          className="bg-white border-b"
          style={{ borderColor: '#E5E7EB' }}
        >
          <TabsList className="grid w-full grid-cols-4 bg-transparent">
            <TabsTrigger value="posts" style={{ fontSize: '15px' }}>Posts</TabsTrigger>
            <TabsTrigger value="replies" style={{ fontSize: '15px' }}>Quotes</TabsTrigger>
            <TabsTrigger value="media" style={{ fontSize: '15px' }}>Media</TabsTrigger>
            <TabsTrigger value="likes" style={{ fontSize: '15px' }}>Likes</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="posts" className="space-y-4">
          {userPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onLike={() => {}}
              onRepost={() => {}}
              onProfileClick={() => {}}
            />
          ))}
        </TabsContent>

        <TabsContent value="replies" className="space-y-4">
          <div className="text-center py-12">
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
              No replies yet
            </h3>
            <p style={{ fontSize: '15px', color: '#6B7280' }}>
              {isCurrentUser ? 'Start engaging with posts to see your replies here' : 'No replies to show'}
            </p>
          </div>
        </TabsContent>

        <TabsContent value="media" className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {userPosts
              .filter(post => post.media)
              .map((post) => (
                <Card key={post.id} className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
                  <div 
                    className="aspect-square bg-gray-200"
                    style={{
                      backgroundImage: `url(${post.media[0]})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  />
                </Card>
              ))}
            {userPosts.filter(post => post.media).length === 0 && (
              <div className="col-span-full text-center py-12">
                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
                  No media posts yet
                </h3>
                <p style={{ fontSize: '15px', color: '#6B7280' }}>
                  {isCurrentUser ? 'Share photos and videos to see them here' : 'No media to show'}
                </p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="likes" className="space-y-4">
          <div className="text-center py-12">
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
              {isCurrentUser ? 'Your likes are private' : 'Likes are private'}
            </h3>
            <p style={{ fontSize: '15px', color: '#6B7280' }}>
              {isCurrentUser ? 'Only you can see posts you\'ve liked' : 'This user\'s likes are private'}
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}