import React, { useState } from 'react';
import { PostComposer } from './PostComposer';
import { PostCard } from './PostCard';

interface FeedProps {
  onProfileClick: (user: any) => void;
}

export function Feed({ onProfileClick }: FeedProps) {
  const [posts, setPosts] = useState([
    {
      id: 1,
      user: {
        name: 'Aman Gupta',
        handle: '@aman',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
        bio: 'Ceo founder building Blueland'
      },
      content: "USA's startup gap 🏢 We need more innovation hubs in tier-2 cities. What do you think?",
      hashtags: ['#startups', '#usa', '#innovation'],
      timestamp: '2h',
      likes: 24,
      reposts: 8,
      replies: 12,
      isLiked: false,
      isReposted: false,
    },
    {
      id: 2,
      user: {
        name: 'James Carter',
        handle: '@james',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=40&h=40&fit=crop&crop=face',
        bio: 'Dreamer ✨ | Travel & culture posts'
      },
      content: "Miama weather vibes 🌦️ — Perfect for building outside! Anyone else working from cafes today?",
      poll: {
        question: "Working from cafe or home today?",
        options: [
          { text: "Cafe ☕", votes: 42 },
          { text: "Home 🏠", votes: 28 }
        ]
      },
      timestamp: '4h',
      likes: 18,
      reposts: 3,
      replies: 6,
      isLiked: true,
      isReposted: false,
    },
    {
      id: 3,
      user: {
        name: 'Michael Lee',
        handle: '@michael',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
        bio: 'Tech enthusiast | Problem solver'
      },
      content: "California's water problem 💧 needs urgent tech solutions. Any startups working on this?",
      media: [
        'https://images.unsplash.com/photo-1569163139394-de4e4c43e4e5?w=500&h=300&fit=crop'
      ],
      hashtags: ['#water', '#problems', '#tech', '#solutions'],
      timestamp: '6h',
      likes: 56,
      reposts: 15,
      replies: 23,
      isLiked: false,
      isReposted: true,
    }
  ]);

  const handleNewPost = (newPost: any) => {
    const post = {
      id: posts.length + 1,
      user: {
        name: 'You',
        handle: '@you',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face',
        bio: 'Your bio here'
      },
      content: newPost.content,
      hashtags: newPost.hashtags || [],
      timestamp: 'now',
      likes: 0,
      reposts: 0,
      replies: 0,
      isLiked: false,
      isReposted: false,
      media: newPost.media || []
    };
    setPosts([post, ...posts]);
  };

  const handleLike = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            isLiked: !post.isLiked,
            likes: post.isLiked ? post.likes - 1 : post.likes + 1
          }
        : post
    ));
  };

  const handleRepost = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            isReposted: !post.isReposted,
            reposts: post.isReposted ? post.reposts - 1 : post.reposts + 1
          }
        : post
    ));
  };

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-4">
      <PostComposer onPost={handleNewPost} />
      
      <div className="space-y-4">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onLike={handleLike}
            onRepost={handleRepost}
            onProfileClick={onProfileClick}
          />
        ))}
      </div>
    </div>
  );
}