import { useState } from 'react';
import Header from '@/components/Layout/Header.tsx';
import Footer from '@/components/Layout/Footer.tsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Search, Filter, Grid, List, Users, TrendingUp, Star, Instagram, Youtube, Twitter, ExternalLink, MapPin, Clock, MessageCircle } from 'lucide-react';
import { influencers, categories, filterInfluencers } from '@/lib/data';

const InfluencersDirectory = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [followersRange, setFollowersRange] = useState([1000]);
  const [engagementRange, setEngagementRange] = useState([5]);

  const filteredInfluencers = filterInfluencers(
    influencers,
    searchTerm,
    selectedCategory,
    followersRange,
    engagementRange
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open': return 'bg-green-100 text-green-700';
      case 'In Progress': return 'bg-blue-100 text-blue-700';
      case 'Completed': return 'bg-gray-100 text-gray-700';
      case 'Draft': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="pt-8 pb-20">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Discover Influencers
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Find the perfect creators for your brand from our network of verified influencers
            </p>
          </div>

          {/* Filters Section */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search influencers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* Category Filter */}
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category..." />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category, index) => (
                      <SelectItem key={index} value={index === 0 ? 'all' : category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Followers Range */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Min Followers: {followersRange[0]}K+</label>
                  <Slider
                    value={followersRange}
                    onValueChange={setFollowersRange}
                    max={1000}
                    min={1}
                    step={10}
                    className="w-full"
                  />
                </div>

                {/* Engagement Range */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Min Engagement: {engagementRange[0]}%+</label>
                  <Slider
                    value={engagementRange}
                    onValueChange={setEngagementRange}
                    max={15}
                    min={1}
                    step={0.5}
                    className="w-full"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results Header */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-4">
              <span className="text-lg font-medium">
                {filteredInfluencers.length} influencers found
              </span>
              <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                {filteredInfluencers.length} results
              </Badge>
            </div>
            
            {/* View Toggle */}
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Results Grid */}
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
            {filteredInfluencers.map((influencer) => (
              <Card key={influencer.id} className="group hover:shadow-xl transition-all duration-300 cursor-pointer">
                <CardContent className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src={influencer.image}
                        alt={influencer.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-bold text-lg">{influencer.name}</h3>
                        <p className="text-sm text-gray-500">{influencer.username}</p>
                      </div>
                    </div>
                    {influencer.verified && (
                      <Badge className="bg-green-100 text-green-700 text-xs">
                        Verified
                      </Badge>
                    )}
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1">
                        <Users className="h-4 w-4 text-blue-500" />
                        <span className="font-semibold text-blue-600">{influencer.followersText}</span>
                      </div>
                      <p className="text-xs text-gray-500">Followers</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="font-semibold text-green-600">{influencer.engagement}%</span>
                      </div>
                      <p className="text-xs text-gray-500">Engagement</p>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {influencer.bio}
                  </p>

                  {/* Location & Response Time */}
                  <div className="flex items-center justify-between mb-4 text-xs text-gray-500">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-3 w-3" />
                      <span>{influencer.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{influencer.responseTime}</span>
                    </div>
                  </div>

                  {/* Platforms */}
                  <div className="flex justify-center space-x-2 mb-4">
                    {influencer.platforms.map((platform, index) => (
                      <Button key={index} variant="outline" size="sm" className="p-2 h-8 w-8">
                        {platform.name === 'Instagram' && <Instagram className="h-3 w-3" />}
                        {platform.name === 'YouTube' && <Youtube className="h-3 w-3" />}
                        {platform.name === 'Twitter' && <Twitter className="h-3 w-3" />}
                      </Button>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {influencer.tags.slice(0, 3).map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs px-2 py-1">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Rating & Campaigns */}
                  <div className="flex justify-between items-center mb-4 text-xs text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span>{influencer.rating}</span>
                    </div>
                    <span>{influencer.completedCampaigns} campaigns</span>
                  </div>

                  {/* Price Range */}
                  <div className="text-center mb-4">
                    <p className="text-sm font-medium text-gray-900">{influencer.priceRange}</p>
                    <p className="text-xs text-gray-500">per campaign</p>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2">
                    <Button className="flex-1" size="sm">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Contact
                    </Button>
                    <Button variant="outline" size="sm">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Empty State */}
          {filteredInfluencers.length === 0 && (
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No influencers found</h3>
              <p className="text-gray-500 mb-4">
                Try adjusting your search criteria or filters to find more results.
              </p>
              <Button onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setFollowersRange([1000]);
                setEngagementRange([5]);
              }}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default InfluencersDirectory;