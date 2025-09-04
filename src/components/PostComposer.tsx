import React, { useState } from 'react';
import { Image, Smile, BarChart3, Globe, Lock, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface PostComposerProps {
  onPost: (post: { content: string; hashtags: string[]; media: string[] }) => void;
}

export function PostComposer({ onPost }: PostComposerProps) {
  const [content, setContent] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [visibility, setVisibility] = useState<'public' | 'private'>('public');

  const extractHashtags = (text: string) => {
    const hashtags = text.match(/#\w+/g) || [];
    return hashtags;
  };

  const handlePost = () => {
    if (content.trim()) {
      const hashtags = extractHashtags(content);
      onPost({
        content: content.trim(),
        hashtags,
        media: []
      });
      setContent('');
      setIsExpanded(false);
    }
  };

  if (!isExpanded) {
    return (
      <div 
        className="bg-white p-4 rounded-2xl shadow-sm border cursor-pointer hover:shadow-md transition-shadow"
        style={{ 
          backgroundColor: '#FFFFFF',
          borderColor: '#E5E7EB',
          boxShadow: '0 6px 20px rgba(17,24,39,0.06)'
        }}
        onClick={() => setIsExpanded(true)}
      >
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face" />
            <AvatarFallback>YU</AvatarFallback>
          </Avatar>
          <div 
            className="flex-1 py-3 px-4 rounded-full bg-gray-50 text-gray-500"
            style={{ backgroundColor: '#F9FAFB', color: '#6B7280', fontSize: '15px' }}
          >
            What's on your mind?
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="bg-white p-6 rounded-2xl shadow-sm border"
      style={{ 
        backgroundColor: '#FFFFFF',
        borderColor: '#E5E7EB',
        boxShadow: '0 6px 20px rgba(17,24,39,0.06)'
      }}
    >
      <div className="flex gap-3">
        <Avatar className="w-10 h-10">
          <AvatarImage src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face" />
          <AvatarFallback>YU</AvatarFallback>
        </Avatar>
        
        <div className="flex-1 space-y-4">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            className="border-none resize-none text-lg placeholder:text-gray-400 focus:ring-0 p-0"
            style={{ fontSize: '15px' }}
            rows={3}
            autoFocus
          />
          
          {/* Actions Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors"
                style={{ color: '#6B7280' }}
              >
                <Image size={20} />
                <span style={{ fontSize: '12px' }}>Photo</span>
              </button>
              
              <button 
                className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors"
                style={{ color: '#6B7280' }}
              >
                <Smile size={20} />
                <span style={{ fontSize: '12px' }}>GIF</span>
              </button>
              
              <button 
                className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors"
                style={{ color: '#6B7280' }}
              >
                <BarChart3 size={20} />
                <span style={{ fontSize: '12px' }}>Poll</span>
              </button>
              
              <button 
                onClick={() => setVisibility(visibility === 'public' ? 'private' : 'public')}
                className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors"
                style={{ color: '#6B7280' }}
              >
                {visibility === 'public' ? <Globe size={20} /> : <Lock size={20} />}
                <span style={{ fontSize: '12px' }}>
                  {visibility === 'public' ? 'Public' : 'Private'}
                </span>
              </button>
            </div>
            
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                onClick={() => {
                  setContent('');
                  setIsExpanded(false);
                }}
                style={{ fontSize: '15px' }}
              >
                Cancel
              </Button>
              
              <Button
                onClick={handlePost}
                disabled={!content.trim()}
                className="rounded-full px-6"
                style={{ 
                  backgroundColor: '#1A73E8',
                  color: 'white',
                  fontSize: '15px'
                }}
              >
                <Send size={16} className="mr-2" />
                Post
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}