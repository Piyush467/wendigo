import React, { useState, useEffect, useRef } from 'react';
import {
  Plus, Edit2, Trash2, Image as ImageIcon, Upload, X,
  Bold, Italic, Underline, List, ListOrdered, Link as LinkIcon,
  AlignLeft, AlignCenter, AlignRight, ArrowUpRight
} from 'lucide-react';
import AdminSidebar from './Sidebar';

const BlogManager = ({ setIsAdminLoggedIn }) => {
  const [blogs, setBlogs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const editorRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    shortDescription: '',
    content: '',
    imageUrl: '',
    category: 'General',
    author: 'Brian'
  });

  const sampleData = [
    {
      id: 1,
      title: "Uncovering Hidden Costs",
      category: "Cost Optimization",
      author: "Brian",
      date: "Aug 2025",
      imageUrl: "https://images.unsplash.com/photo-1590650153855-d9e808231d41?w=800&h=600&fit=crop",
      shortDescription: "Exploring unseen operational inefficiencies."
    },
    {
      id: 2,
      title: "Maximizing Operational Efficiency",
      category: "Operations",
      author: "Brian",
      date: "Aug 2025",
      imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
      shortDescription: "Streamlining team workflows."
    },
    {
      id: 3,
      title: "Strategic Planning for Growth",
      category: "Strategy",
      author: "Brian",
      date: "Aug 2025",
      imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
      shortDescription: "Mapping long-term visions."
    }
  ];

  useEffect(() => {
    const saved = localStorage.getItem('blogs');
    if (saved) {
      const parsedData = JSON.parse(saved);
      setBlogs(parsedData.length > 0 ? parsedData : sampleData);
    } else {
      setBlogs(sampleData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    localStorage.setItem('blogs', JSON.stringify(blogs));
  }, [blogs]);

  useEffect(() => {
    if (showForm && editorRef.current) {
      editorRef.current.innerHTML = formData.content;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showForm, editId]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, imageUrl: reader.result });
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      setBlogs(blogs.map(b => b.id === editId ? { ...formData, id: editId } : b));
      setEditId(null);
    } else {
      const newBlog = {
        ...formData,
        id: Date.now(),
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
      };
      setBlogs([...blogs, newBlog]);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({ title: '', shortDescription: '', content: '', imageUrl: '', category: 'General', author: 'Brian' });
    setImagePreview(null);
    setShowForm(false);
    setEditId(null);
  };

  const handleEdit = (blog) => {
    setFormData(blog);
    setImagePreview(blog.imageUrl);
    setEditId(blog.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      setBlogs(blogs.filter(b => b.id !== id));
    }
  };

  const execCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    if (editorRef.current) {
      setFormData({ ...formData, content: editorRef.current.innerHTML });
    }
  };

  // eslint-disable-next-line no-unused-vars
  const ToolbarBtn = ({ onClick, icon: Icon, title }) => (
    <button type="button" onClick={onClick} className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors" title={title}>
      <Icon size={18} />
    </button>
  );

  return (
    <div className="flex font-sans bg-[#0A1D37] min-h-screen">
      <AdminSidebar setIsAdminLoggedIn={setIsAdminLoggedIn} />

      <div className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">

          <div className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-4xl font-bold text-white">Blog Manager</h1>
              <p className="text-blue-200 mt-2">Manage your posts with the live preview design</p>
            </div>
            <button
              onClick={() => { resetForm(); setShowForm(!showForm); }}
              className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2.5 px-6 rounded-lg transition-all flex items-center gap-2"
            >
              {showForm ? <X size={20} /> : <Plus size={20} />}
              {showForm ? 'Cancel' : 'Add New Blog'}
            </button>
          </div>

          {showForm && (
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 animate-in fade-in slide-in-from-top-4 duration-300">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                {editId ? <Edit2 size={24} className="text-blue-500" /> : <Plus size={24} className="text-blue-500" />}
                {editId ? 'Edit Blog Post' : 'Create New Post'}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-slate-700 font-semibold text-sm mb-2">Cover Image</label>
                    <label className="w-full cursor-pointer bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl h-48 flex flex-col items-center justify-center relative overflow-hidden group">
                      {imagePreview ? (
                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <div className="text-center">
                          <Upload size={24} className="mx-auto text-slate-400 group-hover:text-blue-500" />
                          <span className="text-slate-500 text-sm mt-2 block">Upload Image</span>
                        </div>
                      )}
                      <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                    </label>
                  </div>

                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Blog Title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Category"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                </div>

                <div className="border border-slate-200 rounded-xl overflow-hidden">
                  <div className="flex bg-slate-50 p-2 border-b gap-1">
                    <ToolbarBtn onClick={() => execCommand('bold')} icon={Bold} title="Bold" />
                    <ToolbarBtn onClick={() => execCommand('italic')} icon={Italic} title="Italic" />
                    <ToolbarBtn onClick={() => execCommand('insertUnorderedList')} icon={List} title="List" />
                  </div>
                  <div
                    ref={editorRef}
                    contentEditable
                    onInput={(e) => setFormData({ ...formData, content: e.currentTarget.innerHTML })}
                    className="min-h-[200px] p-4 bg-white outline-none prose max-w-none"
                  />
                </div>

                <div className="flex justify-end gap-3">
                  <button type="button" onClick={resetForm} className="px-6 py-2 text-slate-600 font-medium">Cancel</button>
                  <button type="submit" className="bg-blue-600 text-white px-8 py-2 rounded-lg font-bold hover:bg-blue-700 transition-all">
                    {editId ? 'Update Post' : 'Publish Post'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Updated Grid with top-right actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog) => (
              <div key={blog.id} className="group relative bg-white rounded-3xl overflow-hidden flex flex-col h-full shadow-lg transition-all hover:-translate-y-1">

                {/* Actions: Top Right Corner */}
                <div className="absolute top-4 right-4 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    onClick={(e) => { e.stopPropagation(); handleEdit(blog); }}
                    className="p-2 bg-white/90 backdrop-blur-sm rounded-full text-blue-600 shadow-md hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110"
                    title="Edit Post"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(blog.id); }}
                    className="p-2 bg-white/90 backdrop-blur-sm rounded-full text-red-600 shadow-md hover:bg-red-600 hover:text-white transition-all transform hover:scale-110"
                    title="Delete Post"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                {/* Image Area */}
                <div className="h-64 overflow-hidden relative">
                  <img src={blog.imageUrl} alt={blog.title} className="w-full h-full object-cover" />
                </div>

                {/* Content Area */}
                <div className="p-7 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="text-[22px] font-bold text-[#3B82F6] leading-tight mb-8">
                      {blog.title}
                    </h3>
                  </div>

                  <div className="flex justify-between items-end mt-auto">
                    <div className="text-gray-400 text-[13px] leading-relaxed">
                      <p className="mb-0.5 uppercase tracking-wide">By <span className="font-bold text-slate-800">{blog.author || 'Brian'}</span> • {blog.category}</p>
                      <p>{blog.date}</p>
                    </div>

                    <div className="mb-1">
                      <ArrowUpRight size={24} className="text-slate-800" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogManager;