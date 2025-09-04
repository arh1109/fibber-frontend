import React, { useState } from 'react';
import { Search, Send, MoreHorizontal, Phone, Video } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface ChatProps {
  selectedChat: any;
  onChatSelect: (chat: any) => void;
}

export function Chat({ selectedChat, onChatSelect }: ChatProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [messageInput, setMessageInput] = useState('');

  const conversations = [
    {
      id: 1,
      user: {
        name: 'Sarah Yoo',
        handle: '@sarah',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
        online: true
      },
      lastMessage: 'Hey! Saw your post about the startup ecosystem.',
      timestamp: '2m',
      unread: 2
    },
    {
      id: 2,
      user: {
        name: 'Michael Lee',
        handle: '@michael',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=40&h=40&fit=crop&crop=face',
        online: false
      },
      lastMessage: 'The cafe in FDR Park was amazing!',
      timestamp: '1h',
      unread: 0
    },
    {
      id: 3,
      user: {
        name: 'Raghav',
        handle: '@raghav',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
        online: true
      },
      lastMessage: 'Would love to collaborate on the water project.',
      timestamp: '3h',
      unread: 1
    }
  ];

  const messages = selectedChat ? [
    {
      id: 1,
      senderId: selectedChat.user.name,
      content: 'Hey! Saw your post about the startup ecosystem.',
      timestamp: '2:30 PM',
      isOwn: false
    },
    {
      id: 2,
      senderId: 'You',
      content: 'Thanks! Yeah, there\'s so much potential in tier-2 cities.',
      timestamp: '2:32 PM',
      isOwn: true
    },
    {
      id: 3,
      senderId: selectedChat.user.name,
      content: 'Absolutely! I\'m working on something similar. Would love to chat more about it.',
      timestamp: '2:33 PM',
      isOwn: false
    },
    {
      id: 4,
      senderId: 'You',
      content: 'That sounds great! Let\'s set up a call this week.',
      timestamp: '2:35 PM',
      isOwn: true
    }
  ] : [];

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      // Add message logic here
      setMessageInput('');
    }
  };

  if (!selectedChat) {
    return (
      <div className="h-screen flex">
        {/* Conversations List */}
        <div className="w-80 bg-white border-r flex flex-col" style={{ borderColor: '#E5E7EB' }}>
          {/* Header */}
          <div className="p-4 border-b" style={{ borderColor: '#E5E7EB' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
              Messages
            </h2>
            
            {/* Search */}
            <div className="relative mt-3">
              <Search 
                size={16} 
                className="absolute left-3 top-1/2 transform -translate-y-1/2" 
                style={{ color: '#6B7280' }}
              />
              <Input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 rounded-full border-gray-200"
                style={{ 
                  backgroundColor: '#F9FAFB',
                  borderColor: '#E5E7EB',
                  fontSize: '15px'
                }}
              />
            </div>
          </div>

          {/* Conversations */}
          <div className="flex-1 overflow-y-auto">
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => onChatSelect(conversation)}
                className="p-4 border-b hover:bg-gray-50 cursor-pointer transition-colors"
                style={{ borderColor: '#E5E7EB' }}
              >
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={conversation.user.avatar} />
                      <AvatarFallback>{conversation.user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    {conversation.user.online && (
                      <div 
                        className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"
                      />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                        {conversation.user.name}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span style={{ fontSize: '12px', color: '#6B7280' }}>
                          {conversation.timestamp}
                        </span>
                        {conversation.unread > 0 && (
                          <div 
                            className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: '#1A73E8' }}
                          >
                            <span className="text-white" style={{ fontSize: '10px' }}>
                              {conversation.unread}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <p 
                      className="truncate mt-1"
                      style={{ fontSize: '12px', color: '#6B7280' }}
                    >
                      {conversation.lastMessage}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Empty State */}
        <div className="flex-1 flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 6C13.1 6 14 6.9 14 8C14 9.1 13.1 10 12 10C10.9 10 10 9.1 10 8C10 6.9 10.9 6 12 6ZM16 16H8V14C8 12.67 10.67 12 12 12C13.33 12 16 12.67 16 14V16Z" fill="#9CA3AF"/>
              </svg>
            </div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
              Select a conversation
            </h3>
            <p style={{ fontSize: '15px', color: '#6B7280' }}>
              Choose from your existing conversations or start a new one
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex">
      {/* Conversations List */}
      <div className="w-80 bg-white border-r flex flex-col" style={{ borderColor: '#E5E7EB' }}>
        {/* Header */}
        <div className="p-4 border-b" style={{ borderColor: '#E5E7EB' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
            Messages
          </h2>
          
          {/* Search */}
          <div className="relative mt-3">
            <Search 
              size={16} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2" 
              style={{ color: '#6B7280' }}
            />
            <Input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 rounded-full border-gray-200"
              style={{ 
                backgroundColor: '#F9FAFB',
                borderColor: '#E5E7EB',
                fontSize: '15px'
              }}
            />
          </div>
        </div>

        {/* Conversations */}
        <div className="flex-1 overflow-y-auto">
          {conversations.map((conversation) => (
            <div
              key={conversation.id}
              onClick={() => onChatSelect(conversation)}
              className={`p-4 border-b hover:bg-gray-50 cursor-pointer transition-colors ${
                selectedChat?.id === conversation.id ? 'bg-blue-50' : ''
              }`}
              style={{ 
                borderColor: '#E5E7EB',
                backgroundColor: selectedChat?.id === conversation.id ? '#EBF4FF' : undefined
              }}
            >
              <div className="flex items-start gap-3">
                <div className="relative">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={conversation.user.avatar} />
                    <AvatarFallback>{conversation.user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  {conversation.user.online && (
                    <div 
                      className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"
                    />
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                      {conversation.user.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span style={{ fontSize: '12px', color: '#6B7280' }}>
                        {conversation.timestamp}
                      </span>
                      {conversation.unread > 0 && selectedChat?.id !== conversation.id && (
                        <div 
                          className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: '#1A73E8' }}
                        >
                          <span className="text-white" style={{ fontSize: '10px' }}>
                            {conversation.unread}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <p 
                    className="truncate mt-1"
                    style={{ fontSize: '12px', color: '#6B7280' }}
                  >
                    {conversation.lastMessage}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Interface */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Chat Header */}
        <div className="p-4 border-b flex items-center justify-between" style={{ borderColor: '#E5E7EB' }}>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Avatar className="w-10 h-10">
                <AvatarImage src={selectedChat.user.avatar} />
                <AvatarFallback>{selectedChat.user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              {selectedChat.user.online && (
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
              )}
            </div>
            
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                {selectedChat.user.name}
              </h3>
              <p style={{ fontSize: '12px', color: '#6B7280' }}>
                {selectedChat.user.online ? 'Online' : 'Last seen recently'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="rounded-full">
              <Phone size={18} style={{ color: '#6B7280' }} />
            </Button>
            <Button variant="ghost" size="sm" className="rounded-full">
              <Video size={18} style={{ color: '#6B7280' }} />
            </Button>
            <Button variant="ghost" size="sm" className="rounded-full">
              <MoreHorizontal size={18} style={{ color: '#6B7280' }} />
            </Button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                  message.isOwn
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}
                style={{
                  backgroundColor: message.isOwn ? '#1A73E8' : '#F3F4F6',
                  color: message.isOwn ? 'white' : '#111827'
                }}
              >
                <p style={{ fontSize: '15px' }}>{message.content}</p>
                <p 
                  className="mt-1 opacity-70"
                  style={{ fontSize: '12px' }}
                >
                  {message.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-4 border-t" style={{ borderColor: '#E5E7EB' }}>
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Input
                type="text"
                placeholder="Type a message..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="rounded-full pr-12"
                style={{ fontSize: '15px' }}
              />
              <Button
                onClick={handleSendMessage}
                disabled={!messageInput.trim()}
                size="sm"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 rounded-full p-2"
                style={{ backgroundColor: '#1A73E8' }}
              >
                <Send size={16} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}