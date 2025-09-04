import React, { useState } from 'react';
import { Search, Filter, Bookmark, MapPin, Calendar, Briefcase, Clock, DollarSign, Users, ExternalLink } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function Jobs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedJobs, setAppliedJobs] = useState<Set<string>>(new Set());
  const [bookmarkedJobs, setBookmarkedJobs] = useState<Set<string>>(new Set());

  const jobs = [
    {
      id: '1',
      title: 'Senior Product Manager',
      company: 'Google',
      companyLogo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=40&h=40&fit=crop',
      location: 'Charlotte, USA',
      type: 'Full-time',
      experience: '4-7 years',
      salary: '$50,000 - $70,000',
      description: 'Lead product strategy and development for our e-commerce platform. Work with cross-functional teams to deliver innovative solutions that enhance user experience and drive business growth.',
      skills: ['Product Strategy', 'Analytics', 'User Research', 'Agile', 'A/B Testing'],
      posted: '2 days ago',
      applicants: 156,
      remote: false,
      verified: true,
      urgent: false
    },
    {
      id: '2',
      title: 'Full Stack Developer',
      company: 'Advance Auto Parts',
      companyLogo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=40&h=40&fit=crop',
      location: 'Baltimore, Maryland',
      type: 'Full-time',
      experience: '2-4 years',
      salary: '$100,000 - $150,000',
      description: 'Build scalable web applications for our food delivery platform. Work with modern tech stack including React, Node.js, and microservices architecture.',
      skills: ['React', 'Node.js', 'MongoDB', 'JavaScript', 'TypeScript'],
      posted: '1 day ago',
      applicants: 89,
      remote: true,
      verified: true,
      urgent: true
    },
    {
      id: '3',
      title: 'UX Designer',
      company: 'Fidelity',
      companyLogo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=40&h=40&fit=crop',
      location: 'Toledo, USA',
      type: 'Full-time',
      experience: '2-5 years',
      salary: '$60,000 - $70,000',
      description: 'Design intuitive user experiences for fintech products. Collaborate with product teams to create accessible and user-friendly interfaces.',
      skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems', 'Usability Testing'],
      posted: '3 days ago',
      applicants: 67,
      remote: true,
      verified: true,
      urgent: false
    },
    {
      id: '4',
      title: 'Machine Learning Engineer',
      company: 'RedHat',
      companyLogo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=40&h=40&fit=crop',
      location: 'Atlanta, USA',
      type: 'Full-time',
      experience: '3-6 years',
      salary: '$150,000 - $200,000',
      description: 'Analyze large datasets to derive insights for business decisions. Build ML models to optimize ride allocation and pricing strategies.',
      skills: ['Python', 'Machine Learning', 'SQL', 'Statistics', 'TensorFlow'],
      posted: '5 days ago',
      applicants: 234,
      remote: false,
      verified: true,
      urgent: false
    },
    {
      id: '5',
      title: 'DevOps Engineer',
      company: 'Oracle',
      companyLogo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=40&h=40&fit=crop',
      location: 'Denver, USA',
      type: 'Full-time',
      experience: '3-5 years',
      salary: '$120,000 - $150,000',
      description: 'Manage cloud infrastructure and CI/CD pipelines. Ensure high availability and scalability of payment processing systems.',
      skills: ['AWS', 'Kubernetes', 'Docker', 'Jenkins', 'Terraform'],
      posted: '1 week ago',
      applicants: 45,
      remote: true,
      verified: true,
      urgent: false
    }
  ];

  const handleApplyJob = (jobId: string) => {
    const newApplied = new Set(appliedJobs);
    newApplied.add(jobId);
    setAppliedJobs(newApplied);
  };

  const handleBookmarkJob = (jobId: string) => {
    const newBookmarked = new Set(bookmarkedJobs);
    if (newBookmarked.has(jobId)) {
      newBookmarked.delete(jobId);
    } else {
      newBookmarked.add(jobId);
    }
    setBookmarkedJobs(newBookmarked);
  };

  const formatCount = (count: number) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`;
    }
    return count.toString();
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 'bold', color: '#111827' }}>
            Job Opportunities
          </h1>
          <p style={{ fontSize: '15px', color: '#6B7280' }}>
            Discover your next career opportunity
          </p>
        </div>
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
            placeholder="Search jobs, companies, skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 rounded-full"
            style={{ fontSize: '15px' }}
          />
        </div>
        
        <Button variant="outline" className="rounded-full">
          <Filter size={16} className="mr-2" />
          Filter
        </Button>
      </div>

      {/* Job Tabs */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 bg-gray-50" style={{ backgroundColor: '#F9FAFB' }}>
          <TabsTrigger value="all" style={{ fontSize: '15px' }}>
            All Jobs ({jobs.length})
          </TabsTrigger>
          <TabsTrigger value="applied" style={{ fontSize: '15px' }}>
            Applied ({appliedJobs.size})
          </TabsTrigger>
          <TabsTrigger value="bookmarked" style={{ fontSize: '15px' }}>
            Bookmarked ({bookmarkedJobs.size})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {jobs.map((job) => (
            <Card key={job.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={job.companyLogo} />
                      <AvatarFallback>{job.company.charAt(0)}</AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <CardTitle style={{ fontSize: '18px', color: '#111827' }}>
                          {job.title}
                        </CardTitle>
                        {job.urgent && (
                          <Badge 
                            variant="destructive" 
                            style={{ fontSize: '10px', backgroundColor: '#DC2626' }}
                          >
                            Urgent
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-2 mb-2">
                        <p style={{ fontSize: '15px', color: '#1A73E8', fontWeight: '600' }}>
                          {job.company}
                        </p>
                        {job.verified && (
                          <Badge 
                            variant="outline" 
                            style={{ fontSize: '10px', color: '#10B981', borderColor: '#10B981' }}
                          >
                            ✓ Verified
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <MapPin size={14} style={{ color: '#6B7280' }} />
                          <span style={{ fontSize: '12px', color: '#6B7280' }}>
                            {job.location}
                          </span>
                        </div>
                        <Badge variant="secondary" style={{ fontSize: '12px' }}>
                          {job.type}
                        </Badge>
                        {job.remote && (
                          <Badge 
                            variant="outline" 
                            style={{ fontSize: '12px', color: '#10B981', borderColor: '#10B981' }}
                          >
                            Remote
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleBookmarkJob(job.id)}
                    className="rounded-full"
                  >
                    <Bookmark 
                      size={16} 
                      fill={bookmarkedJobs.has(job.id) ? '#1A73E8' : 'none'}
                      style={{ color: bookmarkedJobs.has(job.id) ? '#1A73E8' : '#6B7280' }}
                    />
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p style={{ fontSize: '15px', color: '#6B7280', lineHeight: '1.5' }}>
                  {job.description}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <Clock size={14} style={{ color: '#6B7280' }} />
                      <h4 style={{ fontSize: '12px', fontWeight: '600', color: '#111827' }}>
                        Experience
                      </h4>
                    </div>
                    <p style={{ fontSize: '15px', color: '#6B7280' }}>
                      {job.experience}
                    </p>
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <DollarSign size={14} style={{ color: '#6B7280' }} />
                      <h4 style={{ fontSize: '12px', fontWeight: '600', color: '#111827' }}>
                        Salary
                      </h4>
                    </div>
                    <p style={{ fontSize: '15px', color: '#10B981', fontWeight: '600' }}>
                      {job.salary}
                    </p>
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <Users size={14} style={{ color: '#6B7280' }} />
                      <h4 style={{ fontSize: '12px', fontWeight: '600', color: '#111827' }}>
                        Applicants
                      </h4>
                    </div>
                    <p style={{ fontSize: '15px', color: '#6B7280' }}>
                      {formatCount(job.applicants)} applied
                    </p>
                  </div>
                </div>
                
                <div>
                  <h4 style={{ fontSize: '12px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>
                    Required Skills
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill, index) => (
                      <Badge key={index} variant="outline" style={{ fontSize: '12px' }}>
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: '#E5E7EB' }}>
                  <div className="flex items-center gap-2">
                    <Calendar size={14} style={{ color: '#6B7280' }} />
                    <p style={{ fontSize: '12px', color: '#6B7280' }}>
                      Posted {job.posted}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-full"
                      style={{ fontSize: '12px' }}
                    >
                      <ExternalLink size={14} className="mr-1" />
                      View Details
                    </Button>
                    
                    <Button
                      onClick={() => handleApplyJob(job.id)}
                      disabled={appliedJobs.has(job.id)}
                      size="sm"
                      className="rounded-full"
                      style={{ 
                        backgroundColor: appliedJobs.has(job.id) ? '#10B981' : '#1A73E8',
                        fontSize: '12px'
                      }}
                    >
                      {appliedJobs.has(job.id) ? 'Applied ✓' : 'Apply Now'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="applied" className="space-y-4">
          {appliedJobs.size === 0 ? (
            <div className="text-center py-12">
              <Briefcase size={48} className="mx-auto mb-4 text-gray-300" />
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
                No applications yet
              </h3>
              <p style={{ fontSize: '15px', color: '#6B7280' }}>
                Start applying to jobs that interest you
              </p>
            </div>
          ) : (
            jobs
              .filter(job => appliedJobs.has(job.id))
              .map((job) => (
                <Card key={job.id} className="border-green-200 bg-green-50/30">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={job.companyLogo} />
                          <AvatarFallback>{job.company.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle style={{ fontSize: '18px', color: '#111827' }}>
                            {job.title}
                          </CardTitle>
                          <p style={{ fontSize: '15px', color: '#1A73E8', fontWeight: '600' }}>
                            {job.company}
                          </p>
                        </div>
                      </div>
                      <Badge 
                        style={{ 
                          fontSize: '12px', 
                          backgroundColor: '#10B981',
                          color: 'white'
                        }}
                      >
                        Applied ✓
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p style={{ fontSize: '15px', color: '#6B7280' }}>
                      Application submitted. You'll hear back within 5-7 business days.
                    </p>
                  </CardContent>
                </Card>
              ))
          )}
        </TabsContent>

        <TabsContent value="bookmarked" className="space-y-4">
          {bookmarkedJobs.size === 0 ? (
            <div className="text-center py-12">
              <Bookmark size={48} className="mx-auto mb-4 text-gray-300" />
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
                No bookmarked jobs
              </h3>
              <p style={{ fontSize: '15px', color: '#6B7280' }}>
                Bookmark jobs to save them for later
              </p>
            </div>
          ) : (
            jobs
              .filter(job => bookmarkedJobs.has(job.id))
              .map((job) => (
                <Card key={job.id} className="border-blue-200 bg-blue-50/30">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={job.companyLogo} />
                          <AvatarFallback>{job.company.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle style={{ fontSize: '18px', color: '#111827' }}>
                            {job.title}
                          </CardTitle>
                          <p style={{ fontSize: '15px', color: '#1A73E8', fontWeight: '600' }}>
                            {job.company}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <MapPin size={12} style={{ color: '#6B7280' }} />
                            <span style={{ fontSize: '12px', color: '#6B7280' }}>
                              {job.location}
                            </span>
                            <span style={{ fontSize: '12px', color: '#10B981', fontWeight: '600' }}>
                              {job.salary}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleBookmarkJob(job.id)}
                          className="rounded-full"
                        >
                          <Bookmark 
                            size={16} 
                            fill="#1A73E8"
                            style={{ color: '#1A73E8' }}
                          />
                        </Button>
                        <Button
                          onClick={() => handleApplyJob(job.id)}
                          size="sm"
                          className="rounded-full"
                          style={{ backgroundColor: '#1A73E8', fontSize: '12px' }}
                        >
                          Apply Now
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}