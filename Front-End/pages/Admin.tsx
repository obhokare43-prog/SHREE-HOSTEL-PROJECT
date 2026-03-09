import React, { useState, useEffect } from 'react';
import { apiClient } from '../api/client';
import { Project } from '../types';

interface CanteenItem {
  _id?: string;
  name: string;
  description: string;
  price: number;
  category: 'food' | 'drink' | 'snack';
  available: boolean;
  imageUrl: string;
  popular: boolean;
  calories: number;
}

interface Student {
  _id?: string;
  name: string;
  email: string;
  phone: string;
  course: string;
  semester: number;
  admissionDate: string;
  status: 'active' | 'inactive' | 'graduated';
  fees: {
    paid: number;
    total: number;
    due: number;
  };
}

interface AdminProps {
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
}

const Admin: React.FC<AdminProps> = ({ projects, setProjects }) => {
  // State for tabs
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'canteen' | 'admission' >('overview');
  
  // State for data
  const [canteenItems, setCanteenItems] = useState<CanteenItem[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // State for modals
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [showNewCanteenItemModal, setShowNewCanteenItemModal] = useState(false);
  const [showNewStudentModal, setShowNewStudentModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<{
    type: 'project' | 'canteen' | 'student';
    id: string;
    title: string;
  } | null>(null);

  // Image preview states
  const [projectImagePreview, setProjectImagePreview] = useState<string>('');
  const [canteenImagePreview, setCanteenImagePreview] = useState<string>('');
  const [imageError, setImageError] = useState<string | null>(null);

  // State for new items
  const [newProject, setNewProject] = useState<Partial<Project>>({
    title: '',
    description: '',
    imageUrl: '',
    version: '1.0.0',
    isActive: true,
    techStack: [],
    githubUrl: '',
    liveUrl: '',
    category: 'Web',
    priority: 1,
  });

  const [newCanteenItem, setNewCanteenItem] = useState<Partial<CanteenItem>>({
    name: '',
    description: '',
    price: 0,
    category: 'food',
    available: true,
    imageUrl: '',
    popular: false,
    calories: 0
  });

  const [newStudent, setNewStudent] = useState<Partial<Student>>({
    name: '',
    email: '',
    phone: '',
    course: 'Computer Science',
    semester: 1,
    status: 'active',
    fees: {
      paid: 0,
      total: 50000,
      due: 50000
    }
  });

  // State for bulk operations
  const [selectedProjects, setSelectedProjects] = useState<string[]>([]);
  const [selectedCanteenItems, setSelectedCanteenItems] = useState<string[]>([]);
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);

  // Animation states
  const [pageTransition, setPageTransition] = useState(false);

  // Image validation function
  const validateImageUrl = (url: string): boolean => {
    if (!url) return false;
    // Check if it's a valid URL format
    try {
      new URL(url);
      // Check if it's an image URL (simple check for common image extensions)
      const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.bmp'];
      const lowerUrl = url.toLowerCase();
      return imageExtensions.some(ext => lowerUrl.includes(ext)) || 
             url.includes('unsplash.com') || 
             url.includes('cloudinary.com') ||
             url.includes('images.unsplash.com');
    } catch {
      return false;
    }
  };

  const handleProjectImageChange = (url: string) => {
    setNewProject({...newProject, imageUrl: url});
    if (url && validateImageUrl(url)) {
      setProjectImagePreview(url);
      setImageError(null);
    } else if (url) {
      setImageError('Please enter a valid image URL (e.g., https://example.com/image.jpg)');
      setProjectImagePreview('');
    } else {
      setProjectImagePreview('');
      setImageError(null);
    }
  };

  const handleCanteenImageChange = (url: string) => {
    setNewCanteenItem({...newCanteenItem, imageUrl: url});
    if (url && validateImageUrl(url)) {
      setCanteenImagePreview(url);
      setImageError(null);
    } else if (url) {
      setImageError('Please enter a valid image URL (e.g., https://example.com/image.jpg)');
      setCanteenImagePreview('');
    } else {
      setCanteenImagePreview('');
      setImageError(null);
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    setPageTransition(true);
    const timer = setTimeout(() => setPageTransition(false), 300);
    return () => clearTimeout(timer);
  }, [activeTab]);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [projData, canteenData, studentData] = await Promise.all([
        apiClient.get('/projects'),
        apiClient.get('/canteen'),
        apiClient.get('/students')
      ]);
      setProjects(projData);
      setCanteenItems(canteenData);
      setStudents(studentData);
    } catch (err) {
      console.error('Error fetching admin data', err);
      setError('Failed to load data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Project handlers
  const handleDeleteProject = async (id: string) => {
    try {
      await apiClient.delete(`/projects/${id}`);
      setProjects(prev => prev.filter(p => (p as any)._id !== id));
      setSelectedProjects(prev => prev.filter(pid => pid !== id));
      setShowDeleteConfirm(null);
    } catch (err) {
      console.error('Error deleting project:', err);
      alert('Failed to delete project. Please try again.');
    }
  };

  const handleToggleProject = async (id: string) => {
    try {
      const project = projects.find(p => (p as any)._id === id);
      if (!project) return;
      
      const updated = await apiClient.put(`/projects/${id}`, { 
        isActive: !project.isActive 
      });
      setProjects(prev => prev.map(p => (p as any)._id === id ? updated : p));
    } catch (err) {
      console.error('Error toggling project:', err);
      alert('Failed to update project status.');
    }
  };

  // Canteen handlers
  const handleDeleteCanteenItem = async (id: string) => {
    try {
      await apiClient.delete(`/canteen/${id}`);
      setCanteenItems(prev => prev.filter(p => p._id !== id));
      setSelectedCanteenItems(prev => prev.filter(pid => pid !== id));
      setShowDeleteConfirm(null);
    } catch (err) {
      console.error('Error deleting canteen item:', err);
      alert('Failed to delete item. Please try again.');
    }
  };

  const handleToggleCanteenItem = async (item: CanteenItem) => {
    try {
      const updated = await apiClient.put(`/canteen/${item._id}`, { 
        available: !item.available 
      });
      setCanteenItems(prev => prev.map(i => i._id === item._id ? updated : i));
    } catch (err) {
      console.error('Error toggling canteen item:', err);
      alert('Failed to update item status.');
    }
  };

  // Student handlers
  const handleDeleteStudent = async (id: string) => {
    try {
      await apiClient.delete(`/students/${id}`);
      setStudents(prev => prev.filter(p => p._id !== id));
      setSelectedStudents(prev => prev.filter(pid => pid !== id));
      setShowDeleteConfirm(null);
    } catch (err) {
      console.error('Error deleting student:', err);
      alert('Failed to delete student. Please try again.');
    }
  };

  const handleToggleStudent = async (id: string) => {
    try {
      const student = students.find(s => s._id === id);
      if (!student) return;
      
      const newStatus = student.status === 'active' ? 'inactive' : 'active';
      const updated = await apiClient.put(`/students/${id}`, { 
        status: newStatus 
      });
      setStudents(prev => prev.map(s => s._id === id ? updated : s));
    } catch (err) {
      console.error('Error toggling student:', err);
      alert('Failed to update student status.');
    }
  };

  // Add new project
  const handleAddProject = async () => {
    if (!newProject.title || !newProject.description) {
      alert('Please fill in required fields (Title and Description)');
      return;
    }

    if (!newProject.imageUrl) {
      alert('Please enter an image URL');
      return;
    }

    if (!validateImageUrl(newProject.imageUrl)) {
      alert('Please enter a valid image URL (e.g., https://example.com/image.jpg)');
      return;
    }
    
    try {
      const project = await apiClient.post('/projects', {
        ...newProject,
        createdAt: new Date().toISOString().split('T')[0],
      });
      
      setProjects(prev => [...prev, project]);
      setShowNewProjectModal(false);
      setNewProject({
        title: '',
        description: '',
        imageUrl: '',
        version: '1.0.0',
        isActive: true,
        techStack: [],
        githubUrl: '',
        liveUrl: '',
        category: 'Web',
        priority: 1,
      });
      setProjectImagePreview('');
      setImageError(null);
    } catch (err) {
      console.error('Error adding project:', err);
      alert('Failed to add project. Please try again.');
    }
  };

  // Add new canteen item
  const handleAddCanteenItem = async () => {
    if (!newCanteenItem.name || !newCanteenItem.price) {
      alert('Please fill in required fields (Name and Price)');
      return;
    }

    if (!newCanteenItem.imageUrl) {
      alert('Please enter an image URL');
      return;
    }

    if (!validateImageUrl(newCanteenItem.imageUrl)) {
      alert('Please enter a valid image URL (e.g., https://example.com/image.jpg)');
      return;
    }
    
    try {
      const item = await apiClient.post('/canteen', newCanteenItem);
      
      setCanteenItems(prev => [...prev, item]);
      setShowNewCanteenItemModal(false);
      setNewCanteenItem({
        name: '',
        description: '',
        price: 0,
        category: 'food',
        available: true,
        imageUrl: '',
        popular: false,
        calories: 0
      });
      setCanteenImagePreview('');
      setImageError(null);
    } catch (err) {
      console.error('Error adding canteen item:', err);
      alert('Failed to add item. Please try again.');
    }
  };

  // Add new student
  const handleAddStudent = async () => {
    if (!newStudent.name || !newStudent.email || !newStudent.phone) {
      alert('Please fill in required fields (Name, Email, and Phone)');
      return;
    }
    
    try {
      const student = await apiClient.post('/students', {
        ...newStudent,
        admissionDate: new Date().toISOString().split('T')[0],
        fees: {
          ...newStudent.fees,
          due: (newStudent.fees?.total || 50000) - (newStudent.fees?.paid || 0)
        }
      });
      
      setStudents(prev => [...prev, student]);
      setShowNewStudentModal(false);
      setNewStudent({
        name: '',
        email: '',
        phone: '',
        course: 'Computer Science',
        semester: 1,
        status: 'active',
        fees: {
          paid: 0,
          total: 50000,
          due: 50000
        }
      });
    } catch (err) {
      console.error('Error adding student:', err);
      alert('Failed to add student. Please try again.');
    }
  };

  // Bulk operations
  const handleBulkDeleteProjects = async () => {
    if (selectedProjects.length === 0) return;
    if (window.confirm(`Delete ${selectedProjects.length} selected projects?`)) {
      try {
        await Promise.all(selectedProjects.map(id => apiClient.delete(`/projects/${id}`)));
        setProjects(prev => prev.filter(p => !selectedProjects.includes((p as any)._id)));
        setSelectedProjects([]);
      } catch (err) {
        console.error('Error bulk deleting projects:', err);
        alert('Failed to delete some projects. Please try again.');
      }
    }
  };

  const handleBulkDeleteCanteenItems = async () => {
    if (selectedCanteenItems.length === 0) return;
    if (window.confirm(`Delete ${selectedCanteenItems.length} selected items?`)) {
      try {
        await Promise.all(selectedCanteenItems.map(id => apiClient.delete(`/canteen/${id}`)));
        setCanteenItems(prev => prev.filter(p => !selectedCanteenItems.includes(p._id!)));
        setSelectedCanteenItems([]);
      } catch (err) {
        console.error('Error bulk deleting canteen items:', err);
        alert('Failed to delete some items. Please try again.');
      }
    }
  };

  const handleBulkDeleteStudents = async () => {
    if (selectedStudents.length === 0) return;
    if (window.confirm(`Delete ${selectedStudents.length} selected students?`)) {
      try {
        await Promise.all(selectedStudents.map(id => apiClient.delete(`/students/${id}`)));
        setStudents(prev => prev.filter(p => !selectedStudents.includes(p._id!)));
        setSelectedStudents([]);
      } catch (err) {
        console.error('Error bulk deleting students:', err);
        alert('Failed to delete some students. Please try again.');
      }
    }
  };

  // Toggle selection
  const toggleSelection = (id: string, selectedItems: string[], setSelectedItems: React.Dispatch<React.SetStateAction<string[]>>) => {
    setSelectedItems(prev => 
      prev.includes(id) 
        ? prev.filter(pid => pid !== id)
        : [...prev, id]
    );
  };

  const toggleAll = (items: any[], selectedItems: string[], setSelectedItems: React.Dispatch<React.SetStateAction<string[]>>) => {
    if (selectedItems.length === items.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(items.map(p => p._id || p.id));
    }
  };

  // Calculate statistics
  const totalRevenue = canteenItems.reduce((sum, item) => sum + item.price, 0);
  const activeStudents = students.filter(s => s.status === 'active').length;
  const totalFeesCollected = students.reduce((sum, student) => sum + student.fees.paid, 0);
  const popularItemsCount = canteenItems.filter(item => item.popular).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg animate-pulse">Loading Admin Panel...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-exclamation-triangle text-3xl text-red-600"></i>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">Error</h3>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={fetchInitialData}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Modern Navigation Bar */}
      <nav className="bg-white shadow-lg backdrop-blur-xl bg-white/90 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <div className="h-10 w-10 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center shadow-lg animate-pulse-slow">
                  <i className="fas fa-graduation-cap text-white text-lg"></i>
                </div>
                <div className="ml-4">
                  <span className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                    Admin Panel
                  </span>
                  <p className="text-xs text-gray-500 mt-1">College Management System</p>
                </div>
              </div>
              <div className="hidden lg:ml-12 lg:flex lg:space-x-2">
                {(['overview', 'projects', 'canteen', 'admission'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`relative px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 transform hover:scale-105 ${
                      activeTab === tab
                        ? 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600 shadow-lg shadow-blue-500/10'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <i className={`fas fa-${
                      tab === 'overview' ? 'chart-pie' :
                      tab === 'projects' ? 'cubes' :
                      tab === 'canteen' ? 'utensils' :
                      tab === 'admission' ? 'user-graduate' : 'sliders-h'
                    } mr-3`}></i>
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    {activeTab === tab && (
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-slide-in"></div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mobile Tabs */}
          <div className="lg:hidden mb-6">
            <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
              {(['overview', 'projects', 'canteen', 'admission'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-all transform hover:scale-105 ${
                    activeTab === tab
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                      : 'bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <i className={`fas fa-${
                    tab === 'overview' ? 'chart-pie' :
                    tab === 'projects' ? 'cubes' :
                    tab === 'canteen' ? 'utensils' :
                    tab === 'admission' ? 'user-graduate' : 'sliders-h'
                  } mr-2`}></i>
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className={`space-y-8 transition-all duration-500 transform ${pageTransition ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="group bg-gradient-to-br from-white to-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:rotate-1">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-blue-100 to-blue-50 group-hover:animate-bounce">
                      <i className="fas fa-cube text-2xl text-blue-600"></i>
                    </div>
                    <div className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full animate-pulse">
                      +12%
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{projects.length}</div>
                  <div className="text-sm text-gray-500">Total Projects</div>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="text-xs text-gray-400">Active: {projects.filter(p => p.isActive).length}</div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-blue-600 h-1.5 rounded-full transition-all duration-1000"
                        style={{ width: `${(projects.filter(p => p.isActive).length / Math.max(projects.length, 1)) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="group bg-gradient-to-br from-white to-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:rotate-1">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-purple-100 to-purple-50 group-hover:animate-bounce">
                      <i className="fas fa-utensils text-2xl text-purple-600"></i>
                    </div>
                    <div className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full animate-pulse">
                      +8%
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{canteenItems.length}</div>
                  <div className="text-sm text-gray-500">Canteen Items</div>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="text-xs text-gray-400">Popular: {popularItemsCount}</div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                      <div 
                        className="bg-gradient-to-r from-purple-500 to-purple-600 h-1.5 rounded-full transition-all duration-1000"
                        style={{ width: `${(popularItemsCount / Math.max(canteenItems.length, 1)) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="group bg-gradient-to-br from-white to-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:rotate-1">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-100 to-emerald-50 group-hover:animate-bounce">
                      <i className="fas fa-user-graduate text-2xl text-emerald-600"></i>
                    </div>
                    <div className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full animate-pulse">
                      +24%
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{students.length}</div>
                  <div className="text-sm text-gray-500">Total Students</div>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="text-xs text-gray-400">Active: {activeStudents}</div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                      <div 
                        className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-1.5 rounded-full transition-all duration-1000"
                        style={{ width: `${(activeStudents / Math.max(students.length, 1)) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="group bg-gradient-to-br from-white to-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:rotate-1">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-amber-100 to-amber-50 group-hover:animate-bounce">
                      <i className="fas fa-rupee-sign text-2xl text-amber-600"></i>
                    </div>
                    <div className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full animate-pulse">
                      +18%
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    ₹{totalFeesCollected.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-500">Fees Collected</div>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="text-xs text-gray-400">Revenue: ₹{totalRevenue.toLocaleString()}</div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                      <div 
                        className="bg-gradient-to-r from-amber-500 to-amber-600 h-1.5 rounded-full transition-all duration-1000"
                        style={{ width: `${Math.min((totalFeesCollected / 500000) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-white to-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                    <i className="fas fa-bolt text-amber-500 mr-3 animate-pulse"></i>
                    Quick Actions
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => setShowNewProjectModal(true)}
                      className="group bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4 text-left hover:from-blue-100 hover:to-blue-200 transition-all duration-300 border border-blue-200 transform hover:scale-105"
                    >
                      <div className="flex items-center mb-3">
                        <div className="p-2 rounded-lg bg-blue-500 text-white group-hover:animate-bounce">
                          <i className="fas fa-plus"></i>
                        </div>
                        <div className="ml-3">
                          <div className="font-semibold text-gray-900">New Project</div>
                          <div className="text-xs text-gray-500">Add project</div>
                        </div>
                      </div>
                      <div className="text-xs text-blue-600 group-hover:text-blue-700 transition-colors">
                        <i className="fas fa-arrow-right ml-1 group-hover:translate-x-1 transition-transform"></i>
                      </div>
                    </button>

                    <button 
                      onClick={() => setShowNewCanteenItemModal(true)}
                      className="group bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-4 text-left hover:from-purple-100 hover:to-purple-200 transition-all duration-300 border border-purple-200 transform hover:scale-105"
                    >
                      <div className="flex items-center mb-3">
                        <div className="p-2 rounded-lg bg-purple-500 text-white group-hover:animate-bounce">
                          <i className="fas fa-utensils"></i>
                        </div>
                        <div className="ml-3">
                          <div className="font-semibold text-gray-900">Add Item</div>
                          <div className="text-xs text-gray-500">Canteen menu</div>
                        </div>
                      </div>
                      <div className="text-xs text-purple-600 group-hover:text-purple-700 transition-colors">
                        <i className="fas fa-arrow-right ml-1 group-hover:translate-x-1 transition-transform"></i>
                      </div>
                    </button>

                    <button 
                      onClick={() => setShowNewStudentModal(true)}
                      className="group bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-xl p-4 text-left hover:from-emerald-100 hover:to-emerald-200 transition-all duration-300 border border-emerald-200 transform hover:scale-105"
                    >
                      <div className="flex items-center mb-3">
                        <div className="p-2 rounded-lg bg-emerald-500 text-white group-hover:animate-bounce">
                          <i className="fas fa-user-plus"></i>
                        </div>
                        <div className="ml-3">
                          <div className="font-semibold text-gray-900">New Student</div>
                          <div className="text-xs text-gray-500">Admission</div>
                        </div>
                      </div>
                      <div className="text-xs text-emerald-600 group-hover:text-emerald-700 transition-colors">
                        <i className="fas fa-arrow-right ml-1 group-hover:translate-x-1 transition-transform"></i>
                      </div>
                    </button>

                    {/* <button 
                      onClick={() => setActiveTab('settings')}
                      className="group bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 text-left hover:from-gray-100 hover:to-gray-200 transition-all duration-300 border border-gray-200 transform hover:scale-105"
                    >
                      <div className="flex items-center mb-3">
                        <div className="p-2 rounded-lg bg-gray-600 text-white group-hover:animate-bounce">
                          <i className="fas fa-cog"></i>
                        </div>
                        <div className="ml-3">
                          <div className="font-semibold text-gray-900">Settings</div>
                          <div className="text-xs text-gray-500">Configure</div>
                        </div>
                      </div>
                      <div className="text-xs text-gray-600 group-hover:text-gray-700 transition-colors">
                        <i className="fas fa-arrow-right ml-1 group-hover:translate-x-1 transition-transform"></i>
                      </div>
                    </button> */}
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-gradient-to-br from-white to-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                    <i className="fas fa-history text-blue-500 mr-3 animate-spin-slow"></i>
                    Recent Activity
                  </h3>
                  <div className="space-y-4">
                    {students.slice(0, 3).map((student, index) => (
                      <div 
                        key={student._id} 
                        className="flex items-center justify-between p-4 bg-gray-50/50 rounded-xl hover:bg-gray-100/50 transition-all duration-300 transform hover:scale-102 hover:shadow-md animate-slide-in"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-emerald-100 to-emerald-50 flex items-center justify-center">
                            <i className="fas fa-user text-emerald-600"></i>
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{student.name}</div>
                            <div className="text-xs text-gray-500">Admitted {student.admissionDate}</div>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-300 ${
                          student.status === 'active'
                            ? 'bg-emerald-100 text-emerald-700 animate-pulse'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {student.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Projects Tab */}
          {activeTab === 'projects' && (
            <div className={`space-y-8 transition-all duration-500 transform ${pageTransition ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
              <div className="bg-gradient-to-br from-white to-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Projects</h2>
                      <p className="text-gray-500 mt-1">Manage your portfolio projects</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {selectedProjects.length > 0 && (
                        <div className="flex items-center gap-2 animate-slide-in">
                          <span className="text-sm text-gray-600">{selectedProjects.length} selected</span>
                          <button 
                            onClick={handleBulkDeleteProjects}
                            className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all transform hover:scale-105"
                          >
                            Delete Selected
                          </button>
                        </div>
                      )}
                      <button
                        onClick={() => setShowNewProjectModal(true)}
                        className="px-5 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2 transform hover:scale-105"
                      >
                        <i className="fas fa-plus animate-pulse"></i>
                        Add Project
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gradient-to-r from-gray-50 to-gray-100/50">
                        <th className="px-6 py-4 text-left">
                          <input
                            type="checkbox"
                            checked={selectedProjects.length === projects.length && projects.length > 0}
                            onChange={() => toggleAll(projects, selectedProjects, setSelectedProjects)}
                            className="rounded-lg border-gray-300 text-blue-500 focus:ring-blue-500 cursor-pointer transition-transform hover:scale-110"
                          />
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Project</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Status</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Category</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Date</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {projects.map((project, index) => (
                        <tr 
                          key={(project as any)._id} 
                          className="hover:bg-gray-50/50 transition-all duration-300 animate-slide-in"
                          style={{ animationDelay: `${index * 50}ms` }}
                        >
                          <td className="px-6 py-4">
                            <input
                              type="checkbox"
                              checked={selectedProjects.includes((project as any)._id)}
                              onChange={() => toggleSelection((project as any)._id, selectedProjects, setSelectedProjects)}
                              className="rounded-lg border-gray-300 text-blue-500 focus:ring-blue-500 cursor-pointer transition-transform hover:scale-110"
                            />
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-4">
                              <div className="relative">
                                <img 
                                  src={project.imageUrl || 'https://via.placeholder.com/48?text=No+Image'} 
                                  className="w-12 h-12 rounded-xl object-cover shadow transition-transform hover:scale-110 duration-300" 
                                  alt={project.title}
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/48?text=Error';
                                  }}
                                />
                                {project.isActive && (
                                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
                                )}
                              </div>
                              <div>
                                <div className="font-semibold text-gray-900">{project.title}</div>
                                <div className="text-sm text-gray-500 truncate max-w-xs">{project.description}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() => handleToggleProject((project as any)._id)}
                              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all transform hover:scale-105 ${
                                project.isActive 
                                  ? 'bg-gradient-to-r from-green-100 to-green-50 text-green-700 hover:from-green-200'
                                  : 'bg-gradient-to-r from-red-100 to-red-50 text-red-700 hover:from-red-200'
                              }`}
                            >
                              {project.isActive ? 'Active' : 'Inactive'}
                            </button>
                          </td>
                          <td className="px-6 py-4">
                            <span className="px-3 py-1.5 bg-gradient-to-r from-blue-100 to-blue-50 text-blue-700 rounded-lg text-sm font-medium">
                              {project.category}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-gray-500">{project.createdAt}</td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() => setShowDeleteConfirm({
                                type: 'project',
                                id: (project as any)._id,
                                title: project.title
                              })}
                              className="px-4 py-2 bg-gradient-to-r from-red-100 to-red-50 text-red-600 rounded-lg text-sm font-semibold hover:from-red-200 transition-all transform hover:scale-105"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Canteen Tab */}
          {activeTab === 'canteen' && (
            <div className={`space-y-8 transition-all duration-500 transform ${pageTransition ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
              <div className="bg-gradient-to-br from-white to-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Canteen Management</h2>
                      <p className="text-gray-500 mt-1">Manage food items and menu</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {selectedCanteenItems.length > 0 && (
                        <div className="flex items-center gap-2 animate-slide-in">
                          <span className="text-sm text-gray-600">{selectedCanteenItems.length} selected</span>
                          <button 
                            onClick={handleBulkDeleteCanteenItems}
                            className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all transform hover:scale-105"
                          >
                            Delete Selected
                          </button>
                        </div>
                      )}
                      <button
                        onClick={() => setShowNewCanteenItemModal(true)}
                        className="px-5 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all shadow-lg shadow-purple-500/20 flex items-center gap-2 transform hover:scale-105"
                      >
                        <i className="fas fa-plus animate-pulse"></i>
                        Add Item
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {canteenItems.map((item, index) => (
                      <div 
                        key={item._id} 
                        className="bg-gradient-to-br from-white to-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 group animate-slide-in"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="relative overflow-hidden">
                          <img 
                            className="h-48 w-full object-cover group-hover:scale-110 transition-transform duration-700" 
                            src={item.imageUrl || 'https://via.placeholder.com/400x300?text=No+Image'} 
                            alt={item.name}
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x300?text=Image+Error';
                            }}
                          />
                          <div className="absolute top-4 right-4">
                            <input
                              type="checkbox"
                              checked={selectedCanteenItems.includes(item._id!)}
                              onChange={() => toggleSelection(item._id!, selectedCanteenItems, setSelectedCanteenItems)}
                              className="rounded-lg border-gray-300 text-purple-500 focus:ring-purple-500 cursor-pointer transition-transform hover:scale-110"
                            />
                          </div>
                          {item.popular && (
                            <div className="absolute top-4 left-4 animate-bounce">
                              <span className="px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg">
                                <i className="fas fa-star mr-1"></i> Popular
                              </span>
                            </div>
                          )}
                          <div className="absolute bottom-4 left-4">
                            <span className="px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg">
                              ₹{item.price}
                            </span>
                          </div>
                        </div>
                        <div className="p-6">
                          <div className="flex justify-between items-start mb-3">
                            <h4 className="text-lg font-bold text-gray-900">{item.name}</h4>
                            <button
                              onClick={() => handleToggleCanteenItem(item)}
                              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all transform hover:scale-105 ${
                                item.available 
                                  ? 'bg-gradient-to-r from-green-100 to-green-50 text-green-700 hover:from-green-200'
                                  : 'bg-gradient-to-r from-red-100 to-red-50 text-red-700 hover:from-red-200'
                              }`}
                            >
                              {item.available ? 'Available' : 'Unavailable'}
                            </button>
                          </div>
                          <p className="text-sm text-gray-500 mb-4 line-clamp-2">{item.description}</p>
                          <div className="flex justify-between items-center">
                            <div className="text-xs text-gray-400">
                              <i className="fas fa-fire mr-1"></i> {item.calories} cal
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleToggleCanteenItem(item)}
                                className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-100 to-blue-50 text-blue-600 hover:from-blue-200 flex items-center justify-center transition-all transform hover:scale-110 hover:rotate-12"
                              >
                                <i className={`fas fa-${item.available ? 'eye-slash' : 'eye'}`}></i>
                              </button>
                              <button
                                onClick={() => setShowDeleteConfirm({
                                  type: 'canteen',
                                  id: item._id!,
                                  title: item.name
                                })}
                                className="w-10 h-10 rounded-xl bg-gradient-to-r from-red-100 to-red-50 text-red-600 hover:from-red-200 flex items-center justify-center transition-all transform hover:scale-110 hover:rotate-12"
                              >
                                <i className="fas fa-trash"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Admission Tab */}
          {activeTab === 'admission' && (
            <div className={`space-y-8 transition-all duration-500 transform ${pageTransition ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
              <div className="bg-gradient-to-br from-white to-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Student Admissions</h2>
                      <p className="text-gray-500 mt-1">Manage student admissions and records</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {selectedStudents.length > 0 && (
                        <div className="flex items-center gap-2 animate-slide-in">
                          <span className="text-sm text-gray-600">{selectedStudents.length} selected</span>
                          <button 
                            onClick={handleBulkDeleteStudents}
                            className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all transform hover:scale-105"
                          >
                            Delete Selected
                          </button>
                        </div>
                      )}
                      <button
                        onClick={() => setShowNewStudentModal(true)}
                        className="px-5 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all shadow-lg shadow-emerald-500/20 flex items-center gap-2 transform hover:scale-105"
                      >
                        <i className="fas fa-user-plus animate-pulse"></i>
                        New Admission
                      </button>
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gradient-to-r from-gray-50 to-gray-100/50">
                        <th className="px-6 py-4 text-left">
                          <input
                            type="checkbox"
                            checked={selectedStudents.length === students.length && students.length > 0}
                            onChange={() => toggleAll(students, selectedStudents, setSelectedStudents)}
                            className="rounded-lg border-gray-300 text-emerald-500 focus:ring-emerald-500 cursor-pointer transition-transform hover:scale-110"
                          />
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Student</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Course</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Status</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Fees</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {students.map((student, index) => (
                        <tr 
                          key={student._id} 
                          className="hover:bg-gray-50/50 transition-all duration-300 animate-slide-in"
                          style={{ animationDelay: `${index * 50}ms` }}
                        >
                          <td className="px-6 py-4">
                            <input
                              type="checkbox"
                              checked={selectedStudents.includes(student._id!)}
                              onChange={() => toggleSelection(student._id!, selectedStudents, setSelectedStudents)}
                              className="rounded-lg border-gray-300 text-emerald-500 focus:ring-emerald-500 cursor-pointer transition-transform hover:scale-110"
                            />
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-emerald-100 to-emerald-50 flex items-center justify-center">
                                <i className="fas fa-user text-emerald-600"></i>
                              </div>
                              <div>
                                <div className="font-semibold text-gray-900">{student.name}</div>
                                <div className="text-sm text-gray-500">{student.email}</div>
                                <div className="text-xs text-gray-400">{student.phone}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <div className="font-medium text-gray-900">{student.course}</div>
                              <div className="text-sm text-gray-500">Sem {student.semester}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() => handleToggleStudent(student._id!)}
                              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all transform hover:scale-105 ${
                                student.status === 'active'
                                  ? 'bg-gradient-to-r from-emerald-100 to-emerald-50 text-emerald-700 hover:from-emerald-200 animate-pulse'
                                  : student.status === 'graduated'
                                  ? 'bg-gradient-to-r from-blue-100 to-blue-50 text-blue-700 hover:from-blue-200'
                                  : 'bg-gradient-to-r from-red-100 to-red-50 text-red-700 hover:from-red-200'
                              }`}
                            >
                              {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                            </button>
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <div className="font-medium text-gray-900">
                                ₹{student.fees.paid.toLocaleString()}/₹{student.fees.total.toLocaleString()}
                              </div>
                              <div className="text-sm text-red-600">
                                Due: ₹{student.fees.due.toLocaleString()}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() => setShowDeleteConfirm({
                                type: 'student',
                                id: student._id!,
                                title: student.name
                              })}
                              className="px-4 py-2 bg-gradient-to-r from-red-100 to-red-50 text-red-600 rounded-lg text-sm font-semibold hover:from-red-200 transition-all transform hover:scale-105"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* New Project Modal */}
      {showNewProjectModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl transform animate-slide-up">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900">Add New Project</h3>
              <p className="text-gray-500 mt-2">Fill in the project details</p>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="transform hover:scale-105 transition-all duration-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Project Title *</label>
                  <input
                    type="text"
                    value={newProject.title}
                    onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="My Awesome Project"
                  />
                </div>
                <div className="transform hover:scale-105 transition-all duration-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Version</label>
                  <input
                    type="text"
                    value={newProject.version}
                    onChange={(e) => setNewProject({...newProject, version: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="1.0.0"
                  />
                </div>
                <div className="md:col-span-2 transform hover:scale-105 transition-all duration-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Image URL *</label>
                  <input
                    type="url"
                    value={newProject.imageUrl}
                    onChange={(e) => handleProjectImageChange(e.target.value)}
                    className={`w-full px-4 py-3 bg-gray-50 border ${imageError ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
                    placeholder="https://example.com/image.jpg"
                  />
                  <p className="text-xs text-gray-500 mt-1">Enter a direct image link (e.g., https://example.com/image.jpg)</p>
                  {imageError && <p className="text-xs text-red-500 mt-1">{imageError}</p>}
                </div>
                {projectImagePreview && (
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Image Preview</label>
                    <div className="relative w-full h-48 rounded-xl overflow-hidden border border-gray-200">
                      <img 
                        src={projectImagePreview} 
                        alt="Preview" 
                        className="w-full h-full object-cover"
                        onError={() => {
                          setImageError('Failed to load image. Please check the URL.');
                          setProjectImagePreview('');
                        }}
                      />
                    </div>
                  </div>
                )}
                <div className="md:col-span-2 transform hover:scale-105 transition-all duration-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                  <textarea
                    value={newProject.description}
                    onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                    rows={3}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Describe your project..."
                  />
                </div>
                <div className="transform hover:scale-105 transition-all duration-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={newProject.category}
                    onChange={(e) => setNewProject({...newProject, category: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  >
                    <option value="Web">Web</option>
                    <option value="Mobile">Mobile</option>
                    <option value="Desktop">Desktop</option>
                    <option value="AI/ML">AI/ML</option>
                    <option value="Game">Game</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="transform hover:scale-105 transition-all duration-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Priority (1-10)</label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={newProject.priority}
                    onChange={(e) => setNewProject({...newProject, priority: parseInt(e.target.value)})}
                    className="w-full"
                  />
                  <div className="text-sm text-gray-500 text-center mt-2">
                    Priority: <span className="font-bold">{newProject.priority}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end gap-4">
              <button
                onClick={() => {
                  setShowNewProjectModal(false);
                  setProjectImagePreview('');
                  setImageError(null);
                }}
                className="px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 font-semibold rounded-xl hover:shadow-lg transition-all transform hover:scale-105"
              >
                Cancel
              </button>
              <button
                onClick={handleAddProject}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all shadow-lg shadow-blue-500/20 transform hover:scale-105"
              >
                Add Project
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Canteen Item Modal */}
      {showNewCanteenItemModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl transform animate-slide-up">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900">Add New Canteen Item</h3>
              <p className="text-gray-500 mt-2">Add item to canteen menu</p>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="transform hover:scale-105 transition-all duration-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Item Name *</label>
                  <input
                    type="text"
                    value={newCanteenItem.name}
                    onChange={(e) => setNewCanteenItem({...newCanteenItem, name: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    placeholder="Burger, Pizza, etc."
                  />
                </div>
                <div className="transform hover:scale-105 transition-all duration-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price (₹) *</label>
                  <input
                    type="number"
                    value={newCanteenItem.price}
                    onChange={(e) => setNewCanteenItem({...newCanteenItem, price: parseFloat(e.target.value)})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    placeholder="120"
                  />
                </div>
                <div className="md:col-span-2 transform hover:scale-105 transition-all duration-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Image URL *</label>
                  <input
                    type="url"
                    value={newCanteenItem.imageUrl}
                    onChange={(e) => handleCanteenImageChange(e.target.value)}
                    className={`w-full px-4 py-3 bg-gray-50 border ${imageError ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all`}
                    placeholder="https://example.com/image.jpg"
                  />
                  <p className="text-xs text-gray-500 mt-1">Enter a direct image link (e.g., https://example.com/image.jpg)</p>
                  {imageError && <p className="text-xs text-red-500 mt-1">{imageError}</p>}
                </div>
                {canteenImagePreview && (
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Image Preview</label>
                    <div className="relative w-full h-48 rounded-xl overflow-hidden border border-gray-200">
                      <img 
                        src={canteenImagePreview} 
                        alt="Preview" 
                        className="w-full h-full object-cover"
                        onError={() => {
                          setImageError('Failed to load image. Please check the URL.');
                          setCanteenImagePreview('');
                        }}
                      />
                    </div>
                  </div>
                )}
                <div className="transform hover:scale-105 transition-all duration-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={newCanteenItem.category}
                    onChange={(e) => setNewCanteenItem({...newCanteenItem, category: e.target.value as any})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  >
                    <option value="food">Food</option>
                    <option value="drink">Drink</option>
                    <option value="snack">Snack</option>
                  </select>
                </div>
                <div className="transform hover:scale-105 transition-all duration-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Calories</label>
                  <input
                    type="number"
                    value={newCanteenItem.calories}
                    onChange={(e) => setNewCanteenItem({...newCanteenItem, calories: parseInt(e.target.value)})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    placeholder="350"
                  />
                </div>
                <div className="md:col-span-2 transform hover:scale-105 transition-all duration-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={newCanteenItem.description}
                    onChange={(e) => setNewCanteenItem({...newCanteenItem, description: e.target.value})}
                    rows={2}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    placeholder="Describe the item..."
                  />
                </div>
                <div className="flex items-center space-x-4">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newCanteenItem.available}
                      onChange={(e) => setNewCanteenItem({...newCanteenItem, available: e.target.checked})}
                      className="rounded border-gray-300 text-purple-500 focus:ring-purple-500 transition-transform hover:scale-110"
                    />
                    <span className="ml-2 text-sm text-gray-700">Available</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newCanteenItem.popular}
                      onChange={(e) => setNewCanteenItem({...newCanteenItem, popular: e.target.checked})}
                      className="rounded border-gray-300 text-purple-500 focus:ring-purple-500 transition-transform hover:scale-110"
                    />
                    <span className="ml-2 text-sm text-gray-700">Mark as Popular</span>
                  </label>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end gap-4">
              <button
                onClick={() => {
                  setShowNewCanteenItemModal(false);
                  setCanteenImagePreview('');
                  setImageError(null);
                }}
                className="px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 font-semibold rounded-xl hover:shadow-lg transition-all transform hover:scale-105"
              >
                Cancel
              </button>
              <button
                onClick={handleAddCanteenItem}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all shadow-lg shadow-purple-500/20 transform hover:scale-105"
              >
                Add Item
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Student Modal */}
      {showNewStudentModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl transform animate-slide-up">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900">New Student Admission</h3>
              <p className="text-gray-500 mt-2">Register a new student</p>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="transform hover:scale-105 transition-all duration-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                  <input
                    type="text"
                    value={newStudent.name}
                    onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="transform hover:scale-105 transition-all duration-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                  <input
                    type="email"
                    value={newStudent.email}
                    onChange={(e) => setNewStudent({...newStudent, email: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="transform hover:scale-105 transition-all duration-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                  <input
                    type="tel"
                    value={newStudent.phone}
                    onChange={(e) => setNewStudent({...newStudent, phone: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    placeholder="9876543210"
                  />
                </div>
                <div className="transform hover:scale-105 transition-all duration-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Course</label>
                  <select
                    value={newStudent.course}
                    onChange={(e) => setNewStudent({...newStudent, course: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  >
                    <option value="Computer Science">Computer Science</option>
                    <option value="Electrical Engineering">Electrical Engineering</option>
                    <option value="Mechanical Engineering">Mechanical Engineering</option>
                    <option value="Civil Engineering">Civil Engineering</option>
                    <option value="Business Administration">Business Administration</option>
                  </select>
                </div>
                <div className="transform hover:scale-105 transition-all duration-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Semester</label>
                  <select
                    value={newStudent.semester}
                    onChange={(e) => setNewStudent({...newStudent, semester: parseInt(e.target.value)})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                      <option key={sem} value={sem}>Semester {sem}</option>
                    ))}
                  </select>
                </div>
                <div className="transform hover:scale-105 transition-all duration-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={newStudent.status}
                    onChange={(e) => setNewStudent({...newStudent, status: e.target.value as any})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
                <div className="transform hover:scale-105 transition-all duration-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Fees Paid (₹)</label>
                  <input
                    type="number"
                    value={newStudent.fees?.paid || 0}
                    onChange={(e) => setNewStudent({
                      ...newStudent,
                      fees: { ...newStudent.fees!, paid: parseFloat(e.target.value) }
                    })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  />
                </div>
                <div className="transform hover:scale-105 transition-all duration-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Total Fees (₹)</label>
                  <input
                    type="number"
                    value={newStudent.fees?.total || 50000}
                    onChange={(e) => setNewStudent({
                      ...newStudent,
                      fees: { ...newStudent.fees!, total: parseFloat(e.target.value) }
                    })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end gap-4">
              <button
                onClick={() => setShowNewStudentModal(false)}
                className="px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 font-semibold rounded-xl hover:shadow-lg transition-all transform hover:scale-105"
              >
                Cancel
              </button>
              <button
                onClick={handleAddStudent}
                className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all shadow-lg shadow-emerald-500/20 transform hover:scale-105"
              >
                Register Student
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl transform animate-slide-up">
            <div className="p-8 text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-red-100 to-red-50 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                <i className="fas fa-exclamation-triangle text-3xl text-red-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Confirm Delete</h3>
              <p className="text-gray-500 mb-8">
                Are you sure you want to delete "{showDeleteConfirm.title}"? 
                This action cannot be undone.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => setShowDeleteConfirm(null)}
                  className="flex-1 py-3 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 font-semibold rounded-xl hover:shadow-lg transition-all transform hover:scale-105"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (showDeleteConfirm.type === 'project') {
                      handleDeleteProject(showDeleteConfirm.id);
                    } else if (showDeleteConfirm.type === 'canteen') {
                      handleDeleteCanteenItem(showDeleteConfirm.id);
                    } else {
                      handleDeleteStudent(showDeleteConfirm.id);
                    }
                  }}
                  className="flex-1 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all transform hover:scale-105"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add CSS for animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideIn {
          from { 
            opacity: 0;
            transform: translateX(-20px);
          }
          to { 
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }
        
        .animate-slide-in {
          animation: slideIn 0.3s ease-out;
        }
        
        .animate-slide-up {
          animation: slideUp 0.3s ease-out;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 3s infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
        
        .scale-102 {
          --tw-scale-x: 1.02;
          --tw-scale-y: 1.02;
          transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
        }
        
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default Admin;