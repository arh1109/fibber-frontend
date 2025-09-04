import React, { useState } from 'react';
import { Search, Bookmark, FileText, Briefcase, MessageSquare, Calendar, Trash2 } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function Bookmarks() {
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarkedItems, setBookmarkedItems] = useState({
    posts: [
      {
        id: '1',
        type: 'post',
        user: {
          name: 'Aman Gupta',
          handle: '@aman',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
        },
        content: "America startup gap 🏢 We need more innovation hubs in tier-2 cities. What do you think?",
        hashtags: ['#startups', '#usa', '#innovation'],
        bookmarkedAt: '2 days ago',
        likes: 45,
        replies: 12
      },
      {
        id: '2',
        type: 'post',
        user: {
          name: 'Sneha',
          handle: '@sneha',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=40&h=40&fit=crop&crop=face'
        },
        content: "Found this amazing indie artist from Raleigh! 🎶 Her fusion of classical and contemporary is mind-blowing.",
        hashtags: ['#IndieMusic', '#Raleigh', '#Fusion'],
        bookmarkedAt: '1 week ago',
        likes: 28,
        replies: 8
      }
    ],
    jobs: [
      {
        id: '1',
        type: 'job',
        title: 'Senior Product Manager',
        company: 'Flipkart',
        companyLogo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=40&h=40&fit=crop',
        location: 'Washington D.C., USA',
        salary: '$35,000 - 45,000',
        bookmarkedAt: '3 days ago',
        applicants: 156
      },
      {
        id: '2',
        type: 'job',
        title: 'UX Designer',
        company: 'Paytm',
        companyLogo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=40&h=40&fit=crop',
        location: 'Chicago, Illinois',
        salary: '$35,000 - $40,000',
        bookmarkedAt: '5 days ago',
        applicants: 67
      }
    ],
    Marketplace: [
      {
        id: '1',
        type: 'scheme',
        title: 'Startup America Seed Fund Scheme',
        description: 'Financial support to startups for proof of concept, prototype development, product trials, market entry, and commercialization.',
        funding: '$60,000 - 100,000',
        deadline: '31st March 2024',
        bookmarkedAt: '1 week ago',
        category: 'Funding'
      },
      {
        id: '2',
        type: 'scheme',
        title: 'Digital Miami Initiative',
        description: 'Transform Miami into a digitally empowered society and knowledge economy through digital infrastructure and digital literacy.',
        funding: 'Varies by component',
        deadline: 'Ongoing',
        bookmarkedAt: '2 weeks ago',
        category: 'Technology'
      }
    ]
  });

  const handleRemoveBookmark = (type: string, id: string) => {
    setBookmarkedItems(prev => ({
      ...prev,
      [type]: prev[type].filter(item => item.id !== id)
    }));
  };

  const totalBookmarks = Object.values(bookmarkedItems).reduce((total, items) => total + items.length, 0);

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 'bold', color: '#111827' }}>
            Bookmarks
          </h1>
          <p style={{ fontSize: '15px', color: '#6B7280' }}>
            {totalBookmarks} saved items
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search 
          size={18} 
          className="absolute left-3 top-1/2 transform -translate-y-1/2" 
          style={{ color: '#6B7280' }}
        />
        <Input
          type="text"
          placeholder="Search bookmarks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 rounded-full"
          style={{ fontSize: '15px' }}
        />
      </div>

      {/* Bookmarks Tabs */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-gray-50" style={{ backgroundColor: '#F9FAFB' }}>
          <TabsTrigger value="all" style={{ fontSize: '15px' }}>
            All ({totalBookmarks})
          </TabsTrigger>
          <TabsTrigger value="posts" style={{ fontSize: '15px' }}>
            Posts ({bookmarkedItems.posts.length})
          </TabsTrigger>
          <TabsTrigger value="jobs" style={{ fontSize: '15px' }}>
            Jobs ({bookmarkedItems.jobs.length})
          </TabsTrigger>
          <TabsTrigger value="Marketplace" style={{ fontSize: '15px' }}>
            Marketplace ({bookmarkedItems.Marketplace.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {totalBookmarks === 0 ? (
            <div className="text-center py-12">
              <Bookmark size={48} className="mx-auto mb-4 text-gray-300" />
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
                No bookmarks yet
              </h3>
              <p style={{ fontSize: '15px', color: '#6B7280' }}>
                Bookmark posts, jobs, and Marketplace to save them for later
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Bookmarked Posts */}
              {bookmarkedItems.posts.map((post) => (
                <Card key={`post-${post.id}`} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <MessageSquare size={16} style={{ color: '#1A73E8' }} />
                        <Badge variant="secondary" style={{ fontSize: '12px' }}>
                          Post
                        </Badge>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveBookmark('posts', post.id)}
                        className="rounded-full text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={post.user.avatar} />
                        <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                            {post.user.name}
                          </h4>
                          <span style={{ fontSize: '15px', color: '#6B7280' }}>
                            {post.user.handle}
                          </span>
                        </div>
                        <p style={{ fontSize: '15px', color: '#111827', lineHeight: '1.5' }}>
                          {post.content}
                        </p>
                        {post.hashtags && (
                          <div className="flex flex-wrap gap-2 mt-2">
                            {post.hashtags.map((tag, index) => (
                              <span 
                                key={index}
                                className="text-blue-600"
                                style={{ color: '#1A73E8', fontSize: '15px' }}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm pt-2 border-t" style={{ borderColor: '#E5E7EB' }}>
                      <div className="flex items-center gap-4">
                        <span style={{ fontSize: '12px', color: '#6B7280' }}>
                          {post.likes} likes
                        </span>
                        <span style={{ fontSize: '12px', color: '#6B7280' }}>
                          {post.replies} replies
                        </span>
                      </div>
                      <span style={{ fontSize: '12px', color: '#6B7280' }}>
                        Saved {post.bookmarkedAt}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Bookmarked Jobs */}
              {bookmarkedItems.jobs.map((job) => (
                <Card key={`job-${job.id}`} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <Briefcase size={16} style={{ color: '#1A73E8' }} />
                        <Badge variant="secondary" style={{ fontSize: '12px' }}>
                          Job
                        </Badge>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveBookmark('jobs', job.id)}
                        className="rounded-full text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={job.companyLogo} />
                        <AvatarFallback>{job.company.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h4 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
                          {job.title}
                        </h4>
                        <p style={{ fontSize: '15px', color: '#1A73E8', fontWeight: '600' }}>
                          {job.company}
                        </p>
                        <p style={{ fontSize: '12px', color: '#6B7280' }}>
                          {job.location}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: '#E5E7EB' }}>
                      <div className="flex items-center gap-4">
                        <span style={{ fontSize: '15px', color: '#10B981', fontWeight: '600' }}>
                          {job.salary}
                        </span>
                        <span style={{ fontSize: '12px', color: '#6B7280' }}>
                          {job.applicants} applicants
                        </span>
                      </div>
                      <span style={{ fontSize: '12px', color: '#6B7280' }}>
                        Saved {job.bookmarkedAt}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Bookmarked Marketplace */}
              {bookmarkedItems.Marketplace.map((scheme) => (
                <Card key={`scheme-${scheme.id}`} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <FileText size={16} style={{ color: '#1A73E8' }} />
                        <Badge variant="secondary" style={{ fontSize: '12px' }}>
                          Scheme
                        </Badge>
                        <Badge variant="outline" style={{ fontSize: '10px' }}>
                          {scheme.category}
                        </Badge>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveBookmark('Marketplace', scheme.id)}
                        className="rounded-full text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <h4 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
                        {scheme.title}
                      </h4>
                      <p style={{ fontSize: '15px', color: '#6B7280', lineHeight: '1.5', marginTop: '8px' }}>
                        {scheme.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: '#E5E7EB' }}>
                      <div className="flex items-center gap-4">
                        <span style={{ fontSize: '15px', color: '#10B981', fontWeight: '600' }}>
                          {scheme.funding}
                        </span>
                        <div className="flex items-center gap-1">
                          <Calendar size={14} style={{ color: '#DC2626' }} />
                          <span style={{ fontSize: '12px', color: '#DC2626' }}>
                            {scheme.deadline}
                          </span>
                        </div>
                      </div>
                      <span style={{ fontSize: '12px', color: '#6B7280' }}>
                        Saved {scheme.bookmarkedAt}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="posts" className="space-y-4">
          {bookmarkedItems.posts.length === 0 ? (
            <div className="text-center py-12">
              <MessageSquare size={48} className="mx-auto mb-4 text-gray-300" />
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
                No bookmarked posts
              </h3>
              <p style={{ fontSize: '15px', color: '#6B7280' }}>
                Bookmark interesting posts to read them later
              </p>
            </div>
          ) : (
            bookmarkedItems.posts.map((post) => (
              <Card key={post.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <Badge variant="secondary" style={{ fontSize: '12px' }}>
                      Post
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveBookmark('posts', post.id)}
                      className="rounded-full text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={post.user.avatar} />
                      <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
                          {post.user.name}
                        </h4>
                        <span style={{ fontSize: '15px', color: '#6B7280' }}>
                          {post.user.handle}
                        </span>
                      </div>
                      <p style={{ fontSize: '15px', color: '#111827', lineHeight: '1.5' }}>
                        {post.content}
                      </p>
                      {post.hashtags && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {post.hashtags.map((tag, index) => (
                            <span 
                              key={index}
                              className="text-blue-600"
                              style={{ color: '#1A73E8', fontSize: '15px' }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm pt-2 border-t" style={{ borderColor: '#E5E7EB' }}>
                    <div className="flex items-center gap-4">
                      <span style={{ fontSize: '12px', color: '#6B7280' }}>
                        {post.likes} likes
                      </span>
                      <span style={{ fontSize: '12px', color: '#6B7280' }}>
                        {post.replies} replies
                      </span>
                    </div>
                    <span style={{ fontSize: '12px', color: '#6B7280' }}>
                      Saved {post.bookmarkedAt}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="jobs" className="space-y-4">
          {bookmarkedItems.jobs.length === 0 ? (
            <div className="text-center py-12">
              <Briefcase size={48} className="mx-auto mb-4 text-gray-300" />
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
                No bookmarked jobs
              </h3>
              <p style={{ fontSize: '15px', color: '#6B7280' }}>
                Bookmark jobs you're interested in to apply later
              </p>
            </div>
          ) : (
            bookmarkedItems.jobs.map((job) => (
              <Card key={job.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6 space-y-3">
                  <div className="flex items-start gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={job.companyLogo} />
                      <AvatarFallback>{job.company.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
                        {job.title}
                      </h4>
                      <p style={{ fontSize: '15px', color: '#1A73E8', fontWeight: '600' }}>
                        {job.company}
                      </p>
                      <p style={{ fontSize: '12px', color: '#6B7280' }}>
                        {job.location}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveBookmark('jobs', job.id)}
                      className="rounded-full text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: '#E5E7EB' }}>
                    <div className="flex items-center gap-4">
                      <span style={{ fontSize: '15px', color: '#10B981', fontWeight: '600' }}>
                        {job.salary}
                      </span>
                      <span style={{ fontSize: '12px', color: '#6B7280' }}>
                        {job.applicants} applicants
                      </span>
                    </div>
                    <span style={{ fontSize: '12px', color: '#6B7280' }}>
                      Saved {job.bookmarkedAt}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="Marketplace" className="space-y-4">
          {bookmarkedItems.Marketplace.length === 0 ? (
            <div className="text-center py-12">
              <FileText size={48} className="mx-auto mb-4 text-gray-300" />
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
                No bookmarked Marketplace
              </h3>
              <p style={{ fontSize: '15px', color: '#6B7280' }}>
                Bookmark government Marketplace to apply later
              </p>
            </div>
          ) : (
            bookmarkedItems.Marketplace.map((scheme) => (
              <Card key={scheme.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
                          {scheme.title}
                        </h4>
                        <Badge variant="outline" style={{ fontSize: '10px' }}>
                          {scheme.category}
                        </Badge>
                      </div>
                      <p style={{ fontSize: '15px', color: '#6B7280', lineHeight: '1.5' }}>
                        {scheme.description}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveBookmark('Marketplace', scheme.id)}
                      className="rounded-full text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: '#E5E7EB' }}>
                    <div className="flex items-center gap-4">
                      <span style={{ fontSize: '15px', color: '#10B981', fontWeight: '600' }}>
                        {scheme.funding}
                      </span>
                      <div className="flex items-center gap-1">
                        <Calendar size={14} style={{ color: '#DC2626' }} />
                        <span style={{ fontSize: '12px', color: '#DC2626' }}>
                          {scheme.deadline}
                        </span>
                      </div>
                    </div>
                    <span style={{ fontSize: '12px', color: '#6B7280' }}>
                      Saved {scheme.bookmarkedAt}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}