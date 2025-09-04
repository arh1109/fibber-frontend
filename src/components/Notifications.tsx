import React, { useState } from 'react';
import { Heart, MessageCircle, Repeat2, UserPlus, Bell, Settings } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';

export function Notifications() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'like',
      user: {
        name: 'sarah Yoo',
        handle: '@sarah',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
      },
      action: 'liked your post',
      content: 'USA\'s startup gap 🏢',
      timestamp: '2m ago',
      read: false
    },
    {
      id: 2,
      type: 'repost',
      user: {
        name: 'James',
        handle: '@james',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=40&h=40&fit=crop&crop=face'
      },
      action: 'reposted your post',
      content: 'Building the future of social networking in India',
      timestamp: '15m ago',
      read: false
    },
    {
      id: 3,
      type: 'follow',
      user: {
        name: 'Michael Lee',
        handle: '@Michael',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face'
      },
      action: 'started following you',
      timestamp: '1h ago',
      read: false
    },
    {
      id: 4,
      type: 'reply',
      user: {
        name: 'Ava Thompson',
        handle: '@ava',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=40&h=40&fit=crop&crop=face'
      },
      action: 'replied to your post',
      content: 'Great insights on the startup ecosystem!',
      timestamp: '2h ago',
      read: true
    },
    {
      id: 5,
      type: 'mention',
      user: {
        name: 'Alexander Garcia',
        handle: '@alexander',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face'
      },
      action: 'mentioned you in a post',
      content: '@yourhandle what do you think about this water conservation project?',
      timestamp: '3h ago',
      read: true
    },
    {
      id: 6,
      type: 'like',
      user: {
        name: 'Grace Nguyen',
        handle: '@grace',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=40&h=40&fit=crop&crop=face'
      },
      action: 'liked your reply',
      content: 'Thanks for the feedback!',
      timestamp: '1d ago',
      read: true
    }
  ]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <Heart size={16} style={{ color: '#DC2626' }} fill="#DC2626" />;
      case 'repost':
        return <Repeat2 size={16} style={{ color: '#059669' }} />;
      case 'follow':
        return <UserPlus size={16} style={{ color: '#1A73E8' }} />;
      case 'reply':
        return <MessageCircle size={16} style={{ color: '#6B7280' }} />;
      case 'mention':
        return <Bell size={16} style={{ color: '#F59E0B' }} />;
      default:
        return <Bell size={16} style={{ color: '#6B7280' }} />;
    }
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const filterNotifications = (filter: string) => {
    switch (filter) {
      case 'mentions':
        return notifications.filter(n => n.type === 'mention');
      case 'likes':
        return notifications.filter(n => n.type === 'like');
      case 'follows':
        return notifications.filter(n => n.type === 'follow');
      case 'reposts':
        return notifications.filter(n => n.type === 'repost');
      default:
        return notifications;
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 'bold', color: '#111827' }}>
            Notifications
          </h1>
          {unreadCount > 0 && (
            <div className="flex items-center gap-2 mt-1">
              <Badge 
                variant="default" 
                style={{ 
                  backgroundColor: '#1A73E8',
                  fontSize: '12px'
                }}
              >
                {unreadCount} new
              </Badge>
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={markAllAsRead}
              className="rounded-full"
              style={{ fontSize: '12px' }}
            >
              Mark all read
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            className="rounded-full"
          >
            <Settings size={16} style={{ color: '#6B7280' }} />
          </Button>
        </div>
      </div>

      {/* Notification Tabs */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList 
          className="grid w-full grid-cols-5 bg-gray-50"
          style={{ backgroundColor: '#F9FAFB' }}
        >
          <TabsTrigger value="all" style={{ fontSize: '12px' }}>
            All
          </TabsTrigger>
          <TabsTrigger value="mentions" style={{ fontSize: '12px' }}>
            Mentions
          </TabsTrigger>
          <TabsTrigger value="likes" style={{ fontSize: '12px' }}>
            Likes
          </TabsTrigger>
          <TabsTrigger value="follows" style={{ fontSize: '12px' }}>
            Follows
          </TabsTrigger>
          <TabsTrigger value="reposts" style={{ fontSize: '12px' }}>
            Reposts
          </TabsTrigger>
        </TabsList>

        {['all', 'mentions', 'likes', 'follows', 'reposts'].map((filter) => (
          <TabsContent key={filter} value={filter} className="space-y-3">
            {filterNotifications(filter).length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                  <Bell size={24} style={{ color: '#6B7280' }} />
                </div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
                  No notifications yet
                </h3>
                <p style={{ fontSize: '15px', color: '#6B7280' }}>
                  When you get notifications, they'll show up here
                </p>
              </div>
            ) : (
              filterNotifications(filter).map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 rounded-2xl border transition-all hover:shadow-sm ${
                    !notification.read ? 'bg-blue-50 border-blue-100' : 'bg-white border-gray-200'
                  }`}
                  style={{
                    backgroundColor: !notification.read ? '#EBF4FF' : '#FFFFFF',
                    borderColor: !notification.read ? '#BFDBFE' : '#E5E7EB'
                  }}
                >
                  <div className="flex items-start gap-3">
                    <div className="relative">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={notification.user.avatar} />
                        <AvatarFallback>
                          {notification.user.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      
                      {/* Action Icon */}
                      <div 
                        className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center border-2"
                        style={{ borderColor: '#E5E7EB' }}
                      >
                        {getIcon(notification.type)}
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span 
                          className="font-semibold"
                          style={{ fontSize: '15px', color: '#111827' }}
                        >
                          {notification.user.name}
                        </span>
                        <span style={{ fontSize: '15px', color: '#6B7280' }}>
                          {notification.action}
                        </span>
                        {!notification.read && (
                          <div 
                            className="w-2 h-2 bg-blue-600 rounded-full"
                            style={{ backgroundColor: '#1A73E8' }}
                          />
                        )}
                      </div>
                      
                      <p style={{ fontSize: '12px', color: '#6B7280' }}>
                        {notification.user.handle} · {notification.timestamp}
                      </p>
                      
                      {notification.content && (
                        <div 
                          className="mt-2 p-3 bg-gray-50 rounded-lg"
                          style={{ backgroundColor: '#F9FAFB' }}
                        >
                          <p style={{ fontSize: '15px', color: '#6B7280' }}>
                            {notification.content}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}