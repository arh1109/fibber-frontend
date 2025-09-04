import React from 'react';
import { Heart, MessageCircle, Repeat2, Share, MoreHorizontal } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';

interface PostCardProps {
  post: {
    id: number;
    user: {
      name: string;
      handle: string;
      avatar: string;
      bio: string;
    };
    content: string;
    hashtags?: string[];
    timestamp: string;
    likes: number;
    reposts: number;
    replies: number;
    isLiked: boolean;
    isReposted: boolean;
    media?: string[];
    poll?: {
      question: string;
      options: { text: string; votes: number }[];
    };
  };
  onLike: (postId: number) => void;
  onRepost: (postId: number) => void;
  onProfileClick: (user: any) => void;
}

export function PostCard({ post, onLike, onRepost, onProfileClick }: PostCardProps) {
  const totalVotes = post.poll?.options.reduce((sum, option) => sum + option.votes, 0) || 0;

  const formatCount = (count: number) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`;
    }
    return count.toString();
  };

  return (
    <div 
      className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition-all"
      style={{ 
        backgroundColor: '#FFFFFF',
        borderColor: '#E5E7EB',
        boxShadow: '0 6px 20px rgba(17,24,39,0.06)'
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div 
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => onProfileClick(post.user)}
        >
          <Avatar className="w-10 h-10">
            <AvatarImage src={post.user.avatar} />
            <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-semibold" style={{ color: '#111827', fontSize: '15px' }}>
                {post.user.name}
              </h4>
              <span style={{ color: '#6B7280', fontSize: '15px' }}>
                {post.user.handle}
              </span>
              <span style={{ color: '#6B7280', fontSize: '12px' }}>
                · {post.timestamp}
              </span>
            </div>
          </div>
        </div>
        
        <Button variant="ghost" size="sm" className="rounded-full">
          <MoreHorizontal size={16} style={{ color: '#6B7280' }} />
        </Button>
      </div>

      {/* Content */}
      <div className="mb-4">
        <p style={{ color: '#111827', fontSize: '15px', lineHeight: '1.5' }}>
          {post.content}
        </p>
        
        {post.hashtags && post.hashtags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {post.hashtags.map((tag, index) => (
              <span 
                key={index}
                className="text-blue-600 hover:underline cursor-pointer"
                style={{ color: '#1A73E8', fontSize: '15px' }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Media */}
      {post.media && post.media.length > 0 && (
        <div className="mb-4 rounded-xl overflow-hidden">
          <img 
            src={post.media[0]} 
            alt="Post media"
            className="w-full h-64 object-cover"
          />
        </div>
      )}

      {/* Poll */}
      {post.poll && (
        <div className="mb-4 space-y-3">
          <p style={{ color: '#111827', fontSize: '15px', fontWeight: '500' }}>
            {post.poll.question}
          </p>
          <div className="space-y-2">
            {post.poll.options.map((option, index) => {
              const percentage = totalVotes > 0 ? (option.votes / totalVotes) * 100 : 0;
              
              return (
                <button
                  key={index}
                  className="w-full p-3 rounded-lg border text-left hover:bg-gray-50 transition-colors relative overflow-hidden"
                  style={{ borderColor: '#E5E7EB' }}
                >
                  <div 
                    className="absolute inset-0 bg-blue-50 transition-all"
                    style={{ 
                      width: `${percentage}%`,
                      backgroundColor: '#EBF4FF'
                    }}
                  />
                  <div className="relative flex items-center justify-between">
                    <span style={{ fontSize: '15px', color: '#111827' }}>
                      {option.text}
                    </span>
                    <span style={{ fontSize: '12px', color: '#6B7280' }}>
                      {percentage.toFixed(0)}%
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
          <p style={{ fontSize: '12px', color: '#6B7280' }}>
            {totalVotes} votes
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: '#E5E7EB' }}>
        <button
          onClick={() => {}}
          className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-gray-50 transition-colors"
        >
          <MessageCircle size={18} style={{ color: '#6B7280' }} />
          <span style={{ color: '#6B7280', fontSize: '12px' }}>
            {formatCount(post.replies)}
          </span>
        </button>

        <button
          onClick={() => onRepost(post.id)}
          className={`flex items-center gap-2 px-3 py-2 rounded-full hover:bg-green-50 transition-colors ${
            post.isReposted ? 'text-green-600' : ''
          }`}
        >
          <Repeat2 
            size={18} 
            style={{ color: post.isReposted ? '#059669' : '#6B7280' }} 
          />
          <span 
            style={{ 
              color: post.isReposted ? '#059669' : '#6B7280', 
              fontSize: '12px' 
            }}
          >
            {formatCount(post.reposts)}
          </span>
        </button>

        <button
          onClick={() => onLike(post.id)}
          className={`flex items-center gap-2 px-3 py-2 rounded-full hover:bg-red-50 transition-colors ${
            post.isLiked ? 'text-red-600' : ''
          }`}
        >
          <Heart 
            size={18} 
            style={{ color: post.isLiked ? '#DC2626' : '#6B7280' }}
            fill={post.isLiked ? '#DC2626' : 'none'}
          />
          <span 
            style={{ 
              color: post.isLiked ? '#DC2626' : '#6B7280', 
              fontSize: '12px' 
            }}
          >
            {formatCount(post.likes)}
          </span>
        </button>

        <button className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-gray-50 transition-colors">
          <Share size={18} style={{ color: '#6B7280' }} />
        </button>
      </div>
    </div>
  );
}