import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, MessageSquare, Plus, Image as ImageIcon, Search, Filter, Sparkles, 
  Upload, X, Send, CheckCircle, Smile, User, Camera, PawPrint, MapPin, 
  Calendar, Users, Info, Map
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CommunityPost, CommunityComment, LocationCircle, LocalMeetup } from '../types';
import { 
  getCommunityPosts, saveCommunityPost, likeCommunityPost, addCommunityComment,
  getLocationCircles, joinLocationCircle, createLocationCircle, getLocalMeetups, 
  createLocalMeetup, toggleMeetupAttendance
} from '../lib/db';

interface CommunityBoardProps {
  currentUserName: string;
  currentUserEmail: string;
}

// Curated high-quality pet images for quick selection
const PRESET_PET_IMAGES = [
  { name: 'Playful Corgi', url: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=600' },
  { name: 'Fluffy Persian Cat', url: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=600' },
  { name: 'Majestic Siberian Husky', url: 'https://images.unsplash.com/photo-1531804055935-76f44d7c3621?auto=format&fit=crop&q=80&w=600' },
  { name: 'Cute Golden Kitten', url: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&q=80&w=600' },
  { name: 'Colorful Parakeet', url: 'https://images.unsplash.com/photo-1522856283749-6262ee7f55cd?auto=format&fit=crop&q=80&w=600' },
  { name: 'Tiny Bunny', url: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&q=80&w=600' }
];

export default function CommunityBoard({ currentUserName, currentUserEmail }: CommunityBoardProps) {
  // Main Sub-Tab switcher: 'stories' | 'meetups'
  const [subTab, setSubTab] = useState<'stories' | 'meetups'>('stories');

  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [circles, setCircles] = useState<LocationCircle[]>([]);
  const [meetups, setMeetups] = useState<LocalMeetup[]>([]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'dog' | 'cat' | 'bird' | 'other'>('all');
  const [selectedCircleFilter, setSelectedCircleFilter] = useState<string>('all');
  
  // Post Creator Form State
  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const [petName, setPetName] = useState('');
  const [petType, setPetType] = useState<'dog' | 'cat' | 'bird' | 'other'>('dog');
  const [petBreed, setPetBreed] = useState('');
  const [caption, setCaption] = useState('');
  const [photoOption, setPhotoOption] = useState<'upload' | 'preset' | 'url'>('upload');
  const [presetPhotoUrl, setPresetPhotoUrl] = useState(PRESET_PET_IMAGES[0].url);
  const [customPhotoUrl, setCustomPhotoUrl] = useState('');
  const [uploadedBase64, setUploadedBase64] = useState<string | null>(null);
  const [formError, setFormError] = useState('');
  
  // Location Circle creation Form state
  const [isCreatingCircle, setIsCreatingCircle] = useState(false);
  const [newCityName, setNewCityName] = useState('');
  const [newAreaName, setNewAreaName] = useState('');
  const [newCircleDescription, setNewCircleDescription] = useState('');

  // Meetup creation Form state
  const [isCreatingMeetup, setIsCreatingMeetup] = useState(false);
  const [newMeetupTitle, setNewMeetupTitle] = useState('');
  const [newMeetupDesc, setNewMeetupDesc] = useState('');
  const [newMeetupDate, setNewMeetupDate] = useState('');
  const [newMeetupTime, setNewMeetupTime] = useState('');
  const [newMeetupLocation, setNewMeetupLocation] = useState('');
  const [selectedCircleId, setSelectedCircleId] = useState('');

  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Drag and drop state
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Active Comment Input States
  const [commentInputs, setCommentInputs] = useState<{ [postId: string]: string }>({});

  // Reload all community databases
  const reloadData = () => {
    setPosts(getCommunityPosts());
    setCircles(getLocationCircles());
    setMeetups(getLocalMeetups());
    
    // Auto-select first circle for the form if none selected
    const allCircles = getLocationCircles();
    if (allCircles.length > 0 && !selectedCircleId) {
      setSelectedCircleId(allCircles[0].id);
    }
  };

  useEffect(() => {
    reloadData();
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 3000);
  };

  // Handle local image file upload and convert to base64
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setFormError('Please select a valid image file.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setFormError('Image size exceeds 2MB limit.');
      return;
    }

    setFormError('');
    const reader = new FileReader();
    reader.onloadend = () => {
      setUploadedBase64(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  // Submit new post
  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!petName.trim()) {
      setFormError('Pet name is required.');
      return;
    }
    if (!caption.trim()) {
      setFormError('Please write a caption.');
      return;
    }

    let finalPhotoUrl = '';
    if (photoOption === 'upload') {
      if (!uploadedBase64) {
        setFormError('Please upload an image for your pet.');
        return;
      }
      finalPhotoUrl = uploadedBase64;
    } else if (photoOption === 'preset') {
      finalPhotoUrl = presetPhotoUrl;
    } else {
      if (!customPhotoUrl.trim()) {
        setFormError('Please paste an image URL.');
        return;
      }
      finalPhotoUrl = customPhotoUrl;
    }

    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      petName: petName.trim(),
      petType,
      petBreed: petBreed.trim() || 'Mixed',
      caption: caption.trim(),
      photoUrl: finalPhotoUrl,
      ownerName: currentUserName || 'Lovely Pet Owner',
      ownerEmail: currentUserEmail || 'user@example.com',
      likesCount: 0,
      likedBy: [],
      comments: [],
      createdAt: new Date().toISOString()
    };

    saveCommunityPost(newPost);
    setPosts(getCommunityPosts());
    
    // Reset Form
    setPetName('');
    setPetType('dog');
    setPetBreed('');
    setCaption('');
    setUploadedBase64(null);
    setCustomPhotoUrl('');
    setIsCreatingPost(false);
    setFormError('');
    
    triggerToast("Pet story shared successfully on the photo board!");
  };

  // Create New Location Circle
  const handleSubmitCircle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCityName.trim() || !newAreaName.trim()) {
      setFormError('City name and Area are required.');
      return;
    }

    const newCircle: LocationCircle = {
      id: `circle-${Date.now()}`,
      cityName: newCityName.trim(),
      areaName: newAreaName.trim(),
      description: newCircleDescription.trim() || `Local gathering circle for pet owners in ${newCityName}.`,
      memberCount: 1,
      members: [currentUserEmail || 'user@example.com']
    };

    createLocationCircle(newCircle);
    setCircles(getLocationCircles());

    setNewCityName('');
    setNewAreaName('');
    setNewCircleDescription('');
    setIsCreatingCircle(false);
    setFormError('');

    triggerToast(`Created sub-community circle: ${newCircle.cityName} (${newCircle.areaName})!`);
  };

  // Submit Meetup
  const handleSubmitMeetup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMeetupTitle.trim() || !newMeetupDate || !newMeetupLocation.trim()) {
      setFormError('Meetup Title, Date, and Location Spot are required.');
      return;
    }

    const newMeetup: LocalMeetup = {
      id: `meetup-${Date.now()}`,
      circleId: selectedCircleId || circles[0]?.id || 'circle-1',
      title: newMeetupTitle.trim(),
      description: newMeetupDesc.trim(),
      date: newMeetupDate,
      time: newMeetupTime || '10:00 AM',
      locationName: newMeetupLocation.trim(),
      organizerName: currentUserName || 'Lovely Pet Parent',
      organizerEmail: currentUserEmail || 'user@example.com',
      attendees: [currentUserEmail || 'user@example.com'],
      createdAt: new Date().toISOString()
    };

    createLocalMeetup(newMeetup);
    setMeetups(getLocalMeetups());

    setNewMeetupTitle('');
    setNewMeetupDesc('');
    setNewMeetupDate('');
    setNewMeetupTime('');
    setNewMeetupLocation('');
    setIsCreatingMeetup(false);
    setFormError('');

    triggerToast(`Successfully scheduled "${newMeetup.title}"!`);
  };

  // Toggle Join/Leave Location Circle
  const handleJoinCircle = (circleId: string) => {
    const userEmail = currentUserEmail || 'guest@example.com';
    const updated = joinLocationCircle(circleId, userEmail);
    setCircles(updated);
    
    const circle = updated.find(c => c.id === circleId);
    if (circle) {
      const joined = circle.members.includes(userEmail);
      triggerToast(joined ? `Welcome to the ${circle.cityName} Circle! 🎉` : `Left the ${circle.cityName} Circle.`);
    }
  };

  // Toggle Attendance to Meetup
  const handleToggleMeetupAttend = (meetupId: string) => {
    const userEmail = currentUserEmail || 'guest@example.com';
    const updated = toggleMeetupAttendance(meetupId, userEmail);
    setMeetups(updated);

    const meetup = updated.find(m => m.id === meetupId);
    if (meetup) {
      const attending = meetup.attendees.includes(userEmail);
      triggerToast(attending ? `You are registered to attend "${meetup.title}"! 📅` : `Cancelled RSVP for "${meetup.title}".`);
    }
  };

  // Like Toggle
  const handleLike = (postId: string) => {
    const userEmail = currentUserEmail || 'guest@example.com';
    const updated = likeCommunityPost(postId, userEmail);
    setPosts(updated);
  };

  // Comment submit
  const handleAddComment = (postId: string) => {
    const content = commentInputs[postId];
    if (!content || !content.trim()) return;

    const newComment: CommunityComment = {
      id: `comment-${Date.now()}`,
      userName: currentUserName || 'Paw Friend',
      userEmail: currentUserEmail || 'guest@example.com',
      content: content.trim(),
      createdAt: new Date().toISOString()
    };

    const updated = addCommunityComment(postId, newComment);
    setPosts(updated);
    
    // Clear Input
    setCommentInputs(prev => ({
      ...prev,
      [postId]: ''
    }));
  };

  // Filters logic for Photo Posts
  const filteredPosts = posts.filter(post => {
    const matchesSearch = 
      post.petName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.petBreed.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.caption.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedFilter === 'all' || post.petType === selectedFilter;
    
    return matchesSearch && matchesCategory;
  });

  // Filters logic for Meetups
  const filteredMeetups = meetups.filter(meetup => {
    const matchesCircle = selectedCircleFilter === 'all' || meetup.circleId === selectedCircleFilter;
    const circleOfMeetup = circles.find(c => c.id === meetup.circleId);
    
    const matchesSearch = 
      meetup.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      meetup.locationName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      meetup.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (circleOfMeetup && circleOfMeetup.cityName.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesCircle && matchesSearch;
  });

  return (
    <div className="space-y-8" id="community-board-root">
      {/* Toast Notification */}
      <AnimatePresence>
        {showSuccessToast && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-indigo-600 text-white font-bold py-3 px-6 rounded-2xl shadow-lg flex items-center gap-2 border border-indigo-500"
          >
            <CheckCircle className="w-5 h-5 text-amber-300" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO BANNER SECTION */}
      <div className="relative bg-gradient-to-r from-indigo-700 via-indigo-800 to-slate-900 text-white rounded-3xl p-8 shadow-md overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-x-10 translate-y-10 opacity-10 pointer-events-none">
          <PawPrint className="w-96 h-96" />
        </div>
        <div className="relative z-10 max-w-xl space-y-3">
          <span className="bg-indigo-500/30 text-indigo-100 font-extrabold px-3 py-1.5 rounded-full text-[10px] uppercase tracking-wider flex items-center gap-1.5 w-max">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Paws & Claws Community Space
          </span>
          <h1 className="text-3xl font-black tracking-tight leading-tight">
            Connecting Pet Parents Locally 📍
          </h1>
          <p className="text-indigo-100/90 text-xs md:text-sm leading-relaxed">
            Welcome to our interactive pet sanctuary. Share cute photos of your beloved pets on the Photo Feed, or switch to the <strong>Local Circles</strong> tab to join city-based groups, meet other pet owners, and participate in fun weekend park playdates!
          </p>

          {/* Sub Tab Buttons */}
          <div className="flex gap-2.5 pt-3">
            <button
              onClick={() => { setSubTab('stories'); setSearchTerm(''); }}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs cursor-pointer transition ${
                subTab === 'stories' 
                  ? 'bg-white text-indigo-950 shadow-sm' 
                  : 'bg-indigo-600/50 hover:bg-indigo-600 text-indigo-100'
              }`}
            >
              📷 Photo Stories Feed
            </button>
            <button
              onClick={() => { setSubTab('meetups'); setSearchTerm(''); }}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs cursor-pointer transition ${
                subTab === 'meetups' 
                  ? 'bg-white text-indigo-950 shadow-sm' 
                  : 'bg-indigo-600/50 hover:bg-indigo-600 text-indigo-100'
              }`}
            >
              📍 Local Circles & Meetups
            </button>
          </div>
        </div>
      </div>

      {/* CONTROLS BAR: SEARCH, FILTERS */}
      <div className="bg-white border border-slate-100 p-5 rounded-3xl shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder={
              subTab === 'stories' 
                ? "Search pet names, breeds, stories..." 
                : "Search meetup titles, spots, city..."
            }
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:border-indigo-500 transition"
          />
        </div>

        {/* Dynamic Filters depending on Tab */}
        {subTab === 'stories' ? (
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <span className="text-slate-400 font-bold uppercase text-[10px] tracking-wider mr-2 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Pet Type:
            </span>
            {[
              { id: 'all', label: 'All Pets' },
              { id: 'dog', label: 'Dogs' },
              { id: 'cat', label: 'Cats' },
              { id: 'bird', label: 'Birds' },
              { id: 'other', label: 'Others' }
            ].map(filter => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  selectedFilter === filter.id 
                    ? 'bg-indigo-600 text-white shadow-xs' 
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200/50'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <span className="text-slate-400 font-bold uppercase text-[10px] tracking-wider mr-2 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> City Circle:
            </span>
            <button
              onClick={() => setSelectedCircleFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                selectedCircleFilter === 'all' 
                  ? 'bg-indigo-600 text-white shadow-xs' 
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200/50'
              }`}
            >
              All Cities
            </button>
            {circles.map(circle => (
              <button
                key={circle.id}
                onClick={() => setSelectedCircleFilter(circle.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  selectedCircleFilter === circle.id 
                    ? 'bg-indigo-600 text-white shadow-xs' 
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200/50'
                }`}
              >
                {circle.cityName}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ======================= TAB 1: STORIES FEED ======================= */}
      {subTab === 'stories' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Camera className="w-5 h-5 text-indigo-600" />
              Recent Pet Stories
            </h2>
            <button
              onClick={() => setIsCreatingPost(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-black px-4 py-2 rounded-xl text-xs flex items-center gap-1 cursor-pointer shadow-2xs"
            >
              <Plus className="w-4 h-4" /> Share My Pet Photo
            </button>
          </div>

          {/* Add Post Form */}
          <AnimatePresence>
            {isCreatingPost && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden bg-white border border-slate-150 rounded-3xl p-6 shadow-md"
              >
                <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Camera className="w-5 h-5 text-indigo-600" />
                    <h3 className="font-black text-slate-900 text-sm">Post to Pet Community</h3>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setIsCreatingPost(false)}
                    className="p-1.5 rounded-lg hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <form onSubmit={handleSubmitPost} className="space-y-6">
                  {formError && (
                    <div className="bg-rose-50 text-rose-800 border border-rose-100 text-xs font-bold p-3 rounded-xl flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left parameters */}
                    <div className="space-y-4">
                      <div>
                        <label className="block text-slate-400 font-bold uppercase text-[9px] tracking-wider mb-1.5">Pet's Name *</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Bella, Simba" 
                          value={petName}
                          onChange={(e) => setPetName(e.target.value)}
                          required
                          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-slate-400 font-bold uppercase text-[9px] tracking-wider mb-1.5">Pet Type *</label>
                          <select 
                            value={petType}
                            onChange={(e) => setPetType(e.target.value as any)}
                            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-500"
                          >
                            <option value="dog">Dog</option>
                            <option value="cat">Cat</option>
                            <option value="bird">Bird</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-slate-400 font-bold uppercase text-[9px] tracking-wider mb-1.5">Breed / Hybrid</label>
                          <input 
                            type="text" 
                            placeholder="e.g. Persian, Beagle" 
                            value={petBreed}
                            onChange={(e) => setPetBreed(e.target.value)}
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-slate-400 font-bold uppercase text-[9px] tracking-wider mb-1.5">Caption & Story *</label>
                        <textarea 
                          rows={3}
                          placeholder="Describe what your pet is doing! Add some fun hashtags like #PlayfulDay..."
                          value={caption}
                          onChange={(e) => setCaption(e.target.value)}
                          required
                          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    {/* Right Picture handler */}
                    <div className="space-y-4">
                      <div>
                        <label className="block text-slate-400 font-bold uppercase text-[9px] tracking-wider mb-2">Photo Selector Method</label>
                        <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-200/60 text-xs font-semibold">
                          {[
                            { id: 'upload', label: 'File Upload' },
                            { id: 'preset', label: 'Portraits' },
                            { id: 'url', label: 'Web URL' }
                          ].map(opt => (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setPhotoOption(opt.id as any)}
                              className={`flex-1 py-1.5 font-bold text-[11px] rounded-lg transition cursor-pointer ${
                                photoOption === opt.id 
                                  ? 'bg-white text-slate-900 shadow-xs' 
                                  : 'text-slate-500 hover:text-slate-800'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {photoOption === 'upload' && (
                        <div 
                          onDragOver={handleDragOver}
                          onDragLeave={handleDragLeave}
                          onDrop={handleDrop}
                          onClick={() => fileInputRef.current?.click()}
                          className={`h-44 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-4 transition cursor-pointer text-center ${
                            isDragging 
                              ? 'border-indigo-500 bg-indigo-50/50' 
                              : uploadedBase64 
                                ? 'border-emerald-500 bg-emerald-50/10' 
                                : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'
                          }`}
                        >
                          <input 
                            type="file" 
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            accept="image/*"
                            className="hidden"
                          />
                          
                          {uploadedBase64 ? (
                            <div className="relative w-full h-full flex items-center justify-center">
                              <img 
                                src={uploadedBase64} 
                                alt="Uploaded pet" 
                                className="max-h-36 rounded-lg object-contain shadow-xs"
                                referrerPolicy="no-referrer"
                              />
                              <button 
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setUploadedBase64(null);
                                }}
                                className="absolute top-1 right-1 bg-rose-500 text-white rounded-full p-1 hover:bg-rose-600 transition shadow-md"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto shadow-xs">
                                <Upload className="w-5 h-5" />
                              </div>
                              <div>
                                <p className="text-xs font-bold text-slate-700">Click to upload or Drag & Drop</p>
                                <p className="text-[10px] text-slate-400 mt-0.5">Supports PNG, JPG up to 2MB</p>
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {photoOption === 'preset' && (
                        <div className="space-y-3">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Select one cute pet portrait:</p>
                          <div className="grid grid-cols-3 gap-2">
                            {PRESET_PET_IMAGES.map((img, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setPresetPhotoUrl(img.url)}
                                className={`relative rounded-xl overflow-hidden h-14 border-2 transition cursor-pointer ${
                                  presetPhotoUrl === img.url ? 'border-indigo-600 ring-2 ring-indigo-100' : 'border-transparent hover:border-slate-300'
                                }`}
                              >
                                <img 
                                  src={img.url} 
                                  alt={img.name} 
                                  className="w-full h-full object-cover" 
                                  referrerPolicy="no-referrer"
                                />
                                {presetPhotoUrl === img.url && (
                                  <div className="absolute inset-0 bg-indigo-600/25 flex items-center justify-center">
                                    <CheckCircle className="w-4 h-4 text-white font-black" />
                                  </div>
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {photoOption === 'url' && (
                        <div className="space-y-3">
                          <div>
                            <label className="block text-slate-400 font-bold uppercase text-[9px] tracking-wider mb-1.5">Paste Web URL of Image</label>
                            <input 
                              type="url" 
                              placeholder="e.g. https://images.unsplash.com/photo-..." 
                              value={customPhotoUrl}
                              onChange={(e) => setCustomPhotoUrl(e.target.value)}
                              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-indigo-500"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Submit panel */}
                  <div className="border-t border-slate-100 pt-5 flex justify-end gap-3">
                    <button 
                      type="button"
                      onClick={() => setIsCreatingPost(false)}
                      className="px-4 py-2 border border-slate-200 text-slate-600 font-bold rounded-xl text-xs hover:bg-slate-50 transition cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl text-xs transition shadow-sm flex items-center gap-2 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Post Pet Story
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* NO POSTS FOUND */}
          {filteredPosts.length === 0 ? (
            <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center space-y-4">
              <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                <PawPrint className="w-8 h-8" />
              </div>
              <div className="max-w-md mx-auto space-y-2">
                <h3 className="font-extrabold text-slate-800 text-lg">No pet stories found</h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  We couldn't find any community posts matching "{searchTerm}" or filter category "{selectedFilter}". Be the first to share an update about your pet!
                </p>
                <button 
                  onClick={() => setIsCreatingPost(true)}
                  className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Share First Story
                </button>
              </div>
            </div>
          ) : (
            /* STORIES LIST */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredPosts.map(post => {
                const isLikedByMe = post.likedBy.includes(currentUserEmail || 'guest@example.com');
                return (
                  <motion.article 
                    key={post.id}
                    layout
                    className="bg-white border border-slate-150 rounded-3xl overflow-hidden shadow-xs hover:shadow-sm transition duration-300 flex flex-col"
                  >
                    {/* Header */}
                    <div className="p-5 flex justify-between items-center bg-slate-50/50 border-b border-slate-100">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-full flex items-center justify-center text-xs font-black uppercase shadow-xs">
                          {post.ownerName.charAt(0)}
                        </div>
                        <div className="text-left">
                          <p className="text-[11px] font-black text-slate-800 leading-tight">{post.ownerName}</p>
                          <p className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider">
                            {new Date(post.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className={`px-2.5 py-1 text-[10px] font-extrabold rounded-full border shadow-2xs ${
                          post.petType === 'dog' 
                            ? 'bg-indigo-50 text-indigo-700 border-indigo-100'
                            : post.petType === 'cat'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                              : post.petType === 'bird'
                                ? 'bg-rose-50 text-rose-700 border-rose-100'
                                : 'bg-amber-50 text-amber-700 border-amber-100'
                        }`}>
                          {post.petType.toUpperCase()}
                        </span>
                        <span className="bg-slate-100 text-slate-700 border border-slate-200/50 px-2.5 py-1 text-[10px] font-extrabold rounded-full">
                          {post.petBreed}
                        </span>
                      </div>
                    </div>

                    {/* Image */}
                    <div className="relative aspect-video bg-slate-900 overflow-hidden group">
                      <img 
                        src={post.photoUrl} 
                        alt={post.petName} 
                        className="w-full h-full object-cover group-hover:scale-102 transition duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute bottom-3 left-3 bg-slate-950/70 backdrop-blur-xs text-white px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-xs font-black shadow-md border border-white/10">
                        <PawPrint className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{post.petName}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="p-5 flex-1 space-y-4 flex flex-col justify-between">
                      <div className="space-y-3">
                        <p className="text-xs text-slate-700 font-medium leading-relaxed">
                          {post.caption.split(' ').map((word, i) => {
                            if (word.startsWith('#')) {
                              return <span key={i} className="text-indigo-600 font-bold hover:underline cursor-pointer">{word} </span>;
                            }
                            return word + ' ';
                          })}
                        </p>

                        {/* Likes & Comments trigger */}
                        <div className="flex items-center gap-4 border-t border-b border-slate-100 py-3">
                          <button 
                            onClick={() => handleLike(post.id)}
                            className={`flex items-center gap-1.5 text-xs font-black transition cursor-pointer ${
                              isLikedByMe ? 'text-rose-600 scale-105' : 'text-slate-500 hover:text-rose-600'
                            }`}
                          >
                            <Heart className={`w-4 h-4 transition ${isLikedByMe ? 'fill-rose-600 text-rose-600' : ''}`} />
                            <span>{post.likesCount} {post.likesCount === 1 ? 'Like' : 'Likes'}</span>
                          </button>

                          <div className="flex items-center gap-1.5 text-slate-500 text-xs font-black">
                            <MessageSquare className="w-4 h-4" />
                            <span>{post.comments.length} {post.comments.length === 1 ? 'Comment' : 'Comments'}</span>
                          </div>
                        </div>

                        {/* Comments loop */}
                        <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                          {post.comments.map(comm => (
                            <div key={comm.id} className="bg-slate-50/70 border border-slate-100 p-2.5 rounded-xl text-left space-y-0.5">
                              <div className="flex justify-between items-center">
                                <span className="text-[10px] font-black text-slate-800 flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                                  {comm.userName}
                                </span>
                                <span className="text-[8px] text-slate-400 font-semibold">
                                  {new Date(comm.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-600 font-medium pl-2.5 leading-normal">{comm.content}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Write comment */}
                      <div className="flex gap-2.5 items-center pt-2">
                        <input 
                          type="text" 
                          placeholder="Write a comment..." 
                          value={commentInputs[post.id] || ''}
                          onChange={(e) => setCommentInputs(prev => ({
                            ...prev,
                            [post.id]: e.target.value
                          }))}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handleAddComment(post.id);
                            }
                          }}
                          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-700 placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                        />
                        <button 
                          onClick={() => handleAddComment(post.id)}
                          disabled={!commentInputs[post.id]?.trim()}
                          className={`p-2.5 rounded-xl transition cursor-pointer shadow-2xs ${
                            commentInputs[post.id]?.trim() 
                              ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
                              : 'bg-slate-100 text-slate-300 border border-slate-200/50 cursor-not-allowed'
                          }`}
                        >
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      )}


      {/* ======================= TAB 2: LOCAL CIRCLES & MEETUPS ======================= */}
      {subTab === 'meetups' && (
        <div className="space-y-10">
          
          {/* LOCATION CIRCLES (CITIES) */}
          <div className="space-y-5">
            <div className="flex justify-between items-center">
              <div className="text-left">
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-indigo-600" />
                  City-based Pet Circles
                </h2>
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-0.5">
                  Join groups, get updates, and connect with people near you
                </p>
              </div>
              <button
                onClick={() => setIsCreatingCircle(true)}
                className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-extrabold px-3.5 py-2 rounded-xl text-xs flex items-center gap-1 cursor-pointer transition border border-indigo-100"
              >
                <Plus className="w-4 h-4" /> Add My City
              </button>
            </div>

            {/* Create Location Circle Form */}
            <AnimatePresence>
              {isCreatingCircle && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-slate-50/50 border border-indigo-100 rounded-3xl p-6 shadow-xs space-y-4 overflow-hidden"
                >
                  <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                    <span className="font-black text-slate-800 text-xs uppercase tracking-wide flex items-center gap-1.5">
                      <Map className="w-4 h-4 text-indigo-600" /> Setup a New Local City Group
                    </span>
                    <button 
                      onClick={() => setIsCreatingCircle(false)}
                      className="text-slate-400 hover:text-slate-600 text-xs"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <form onSubmit={handleSubmitCircle} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                    <div>
                      <label className="block text-slate-400 font-bold uppercase text-[9px] tracking-wider mb-1.5">City Name *</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Hyderabad, Chicago, Boston" 
                        value={newCityName}
                        onChange={(e) => setNewCityName(e.target.value)}
                        required
                        className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 font-bold uppercase text-[9px] tracking-wider mb-1.5">Primary Gathering Spot / Area *</label>
                      <input 
                        type="text" 
                        placeholder="e.g. KBR National Park, Millennium Park" 
                        value={newAreaName}
                        onChange={(e) => setNewAreaName(e.target.value)}
                        required
                        className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 font-bold uppercase text-[9px] tracking-wider mb-1.5">Circle Brief Motto</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Meet for weekend morning runs and pet playdates!" 
                        value={newCircleDescription}
                        onChange={(e) => setNewCircleDescription(e.target.value)}
                        className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div className="md:col-span-3 flex justify-end gap-2.5 pt-2">
                      <button 
                        type="button" 
                        onClick={() => setIsCreatingCircle(false)}
                        className="px-4 py-1.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit"
                        className="px-5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl text-xs"
                      >
                        Create Circle & Join
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Circles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {circles.map(circle => {
                const isMember = circle.members.includes(currentUserEmail || 'guest@example.com');
                return (
                  <div 
                    key={circle.id} 
                    className={`p-5 rounded-2xl border text-left flex flex-col justify-between h-44 transition duration-200 ${
                      isMember 
                        ? 'bg-gradient-to-br from-indigo-50/50 to-indigo-50/10 border-indigo-200 shadow-2xs' 
                        : 'bg-white border-slate-150 hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="bg-indigo-100 text-indigo-800 font-black px-2 py-0.5 rounded-md text-[9px] uppercase">
                          {circle.cityName}
                        </span>
                        <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold">
                          <Users className="w-3.5 h-3.5 text-slate-400" />
                          <span>{circle.memberCount} members</span>
                        </div>
                      </div>
                      <h4 className="font-extrabold text-slate-800 text-sm mt-2">{circle.areaName}</h4>
                      <p className="text-[11px] text-slate-500 leading-normal mt-1.5 line-clamp-2">{circle.description}</p>
                    </div>

                    <button
                      onClick={() => handleJoinCircle(circle.id)}
                      className={`w-full py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                        isMember 
                          ? 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200/80' 
                          : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-2xs'
                      }`}
                    >
                      {isMember ? '✓ Joined Circle' : 'Join Circle'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* LOCAL MEETUPS SECTION */}
          <div className="space-y-6">
            <div className="flex justify-between items-center border-t border-slate-100 pt-8">
              <div className="text-left">
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-indigo-600" />
                  Upcoming Local Meetups
                </h2>
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-0.5">
                  Schedule playdates, walks, and picnics with nearby friends
                </p>
              </div>

              <button
                onClick={() => setIsCreatingMeetup(true)}
                disabled={circles.length === 0}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-black px-4 py-2.5 rounded-xl text-xs flex items-center gap-1 cursor-pointer shadow-2xs"
              >
                <Plus className="w-4 h-4" /> Host a Meetup
              </button>
            </div>

            {/* Meetup Creator Form */}
            <AnimatePresence>
              {isCreatingMeetup && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md overflow-hidden"
                >
                  <div className="flex justify-between items-center pb-4 border-b border-slate-150 mb-6">
                    <span className="font-black text-slate-900 text-sm flex items-center gap-2">
                      <Calendar className="w-4.5 h-4.5 text-indigo-600" /> Host & Schedule an Upcoming Pet Meetup
                    </span>
                    <button 
                      onClick={() => setIsCreatingMeetup(false)}
                      className="p-1 rounded hover:bg-slate-100 text-slate-400"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <form onSubmit={handleSubmitMeetup} className="space-y-4 text-left">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-400 font-bold uppercase text-[9px] tracking-wider mb-1.5">Target Location Circle *</label>
                        <select 
                          value={selectedCircleId}
                          onChange={(e) => setSelectedCircleId(e.target.value)}
                          className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none"
                        >
                          {circles.map(circle => (
                            <option key={circle.id} value={circle.id}>
                              {circle.cityName} - {circle.areaName}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-slate-400 font-bold uppercase text-[9px] tracking-wider mb-1.5">Meetup Title / Topic *</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Golden Retriever Play Session, Sunday Morning Cat Talk" 
                          value={newMeetupTitle}
                          onChange={(e) => setNewMeetupTitle(e.target.value)}
                          required
                          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-400 font-bold uppercase text-[9px] tracking-wider mb-1.5">Meetup Description & Details</label>
                      <textarea 
                        rows={2}
                        placeholder="What should people bring? Mention if treats are allowed, leash guidelines, etc."
                        value={newMeetupDesc}
                        onChange={(e) => setNewMeetupDesc(e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-slate-400 font-bold uppercase text-[9px] tracking-wider mb-1.5">Meetup Date *</label>
                        <input 
                          type="date" 
                          value={newMeetupDate}
                          onChange={(e) => setNewMeetupDate(e.target.value)}
                          required
                          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-400 font-bold uppercase text-[9px] tracking-wider mb-1.5">Meetup Time *</label>
                        <input 
                          type="text" 
                          placeholder="e.g. 08:30 AM, 05:00 PM" 
                          value={newMeetupTime}
                          onChange={(e) => setNewMeetupTime(e.target.value)}
                          required
                          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-400 font-bold uppercase text-[9px] tracking-wider mb-1.5">Exact Meetup Spot / Park *</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Main Gate Grass Lawn, Near Dog Sandbox" 
                          value={newMeetupLocation}
                          onChange={(e) => setNewMeetupLocation(e.target.value)}
                          required
                          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
                        />
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-4 flex justify-end gap-3">
                      <button 
                        type="button" 
                        onClick={() => setIsCreatingMeetup(false)}
                        className="px-4 py-2 border border-slate-200 text-slate-600 font-bold rounded-xl text-xs hover:bg-slate-50"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit"
                        className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl text-xs"
                      >
                        Publish Meetup Schedule
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* MEETUPS DISPLAY LIST */}
            {filteredMeetups.length === 0 ? (
              <div className="bg-white border border-slate-100 rounded-3xl p-10 text-center space-y-3">
                <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-400">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-sm">No scheduled meetups found</h4>
                  <p className="text-slate-400 text-xs mt-1">
                    No active meetups matching "{searchTerm}" are currently scheduled.
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredMeetups.map(meetup => {
                  const circle = circles.find(c => c.id === meetup.circleId);
                  const isAttending = meetup.attendees.includes(currentUserEmail || 'guest@example.com');
                  return (
                    <div 
                      key={meetup.id}
                      className="bg-white border border-slate-150 p-6 rounded-3xl shadow-2xs hover:shadow-xs transition flex flex-col justify-between text-left space-y-4"
                    >
                      <div className="space-y-3.5">
                        <div className="flex justify-between items-center">
                          <span className="bg-slate-100 text-slate-800 font-bold px-3 py-1 rounded-full text-[10px] uppercase tracking-wide border border-slate-200/50">
                            📍 {circle ? circle.cityName : 'Local'} • {circle ? circle.areaName : 'Spot'}
                          </span>
                          
                          <div className="flex items-center gap-1.5 text-xs text-indigo-700 font-black bg-indigo-50/70 border border-indigo-100 px-3 py-1 rounded-full">
                            <Users className="w-3.5 h-3.5" />
                            <span>{meetup.attendees.length} attending</span>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <h3 className="font-black text-slate-800 text-base leading-tight">
                            {meetup.title}
                          </h3>
                          <p className="text-xs text-slate-500 font-semibold">
                            Organized by {meetup.organizerName} ({meetup.organizerEmail === currentUserEmail ? 'You' : 'Organizer'})
                          </p>
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed font-medium">
                          {meetup.description}
                        </p>

                        <div className="grid grid-cols-2 gap-3 bg-slate-50 border border-slate-100 p-3 rounded-2xl text-xs">
                          <div className="space-y-0.5">
                            <span className="text-slate-400 font-bold uppercase text-[8px] tracking-wider block">Date & Time</span>
                            <span className="font-extrabold text-slate-700 flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                              {new Date(meetup.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })} @ {meetup.time}
                            </span>
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-slate-400 font-bold uppercase text-[8px] tracking-wider block">Meeting Spot</span>
                            <span className="font-extrabold text-slate-700 flex items-center gap-1 truncate" title={meetup.locationName}>
                              <MapPin className="w-3.5 h-3.5 text-indigo-600" />
                              {meetup.locationName}
                            </span>
                          </div>
                        </div>

                        {/* Attendees List */}
                        <div className="space-y-1.5">
                          <span className="text-slate-400 font-bold uppercase text-[8px] tracking-wider block">Attendees Roster:</span>
                          <div className="flex flex-wrap gap-1.5">
                            {meetup.attendees.map((email, idx) => (
                              <span 
                                key={idx} 
                                className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg text-[10px] font-bold border border-slate-200/50 flex items-center gap-1"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                {email === currentUserEmail ? 'You' : email.split('@')[0]}
                              </span>
                            ))}
                          </div>
                        </div>

                      </div>

                      <div className="pt-2">
                        <button
                          onClick={() => handleToggleMeetupAttend(meetup.id)}
                          className={`w-full py-2.5 rounded-xl text-xs font-black transition cursor-pointer flex items-center justify-center gap-1.5 ${
                            isAttending
                              ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-800'
                              : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-2xs'
                          }`}
                        >
                          {isAttending ? (
                            <>
                              <CheckCircle className="w-4 h-4" />
                              <span>✓ You are RSVP'd</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-4 h-4" />
                              <span>RSVP to Meetup</span>
                            </>
                          )}
                        </button>
                      </div>

                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
