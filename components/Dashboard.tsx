
import React, { useState, useEffect } from 'react';
import { Settings, LogOut, Eye, EyeOff, ChevronUp, ChevronDown, Trash2, Edit2, Palette, Inbox, Layers, User, Globe, Plus, ChevronRight, CornerDownRight, Compass } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { Section, FormSubmission } from '../types';

// --- SMART TEMPLATES FOR NEW ITEMS ---
const getEmptyTemplate = (key: string, sectionType: string) => {
    const timestamp = Date.now();
    
    // 1. Products (Shop)
    if (key === 'products') {
        return {
            id: timestamp,
            name: "New Product",
            price: "$0.00",
            image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?q=80&w=800&auto=format&fit=crop",
            tag: "CATEGORY",
            serial: `NEW-${timestamp}`,
            specs: [{ label: "Spec Label", value: "Value" }]
        };
    }

    // 2. Pricing Tiers (Membership)
    if (key === 'tiers') {
        return {
            id: `tier_${timestamp}`,
            name: "New Tier",
            code: "MOD_NEW",
            priceMonth: 0,
            priceYear: 0,
            description: "Tier description here.",
            highlight: false,
            features: ["New Feature 1", "New Feature 2"]
        };
    }

    // 3. Trainers / Team Members
    if (key === 'members') {
        return {
            id: `MEM_${timestamp}`,
            name: "New Member",
            role: "Role Title",
            code: `OP_${timestamp}`,
            image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=800&auto=format&fit=crop",
            specialties: ["Spec 1", "Spec 2"],
            stats: { exp: "1 YR", rating: "10.0" },
            socials: [{ platform: 'instagram', url: '#' }]
        };
    }

    // 4. Class Programs (Trainers Section)
    if (key === 'programs') {
        return {
            id: `0${Math.floor(Math.random() * 9)}`,
            title: "New Class",
            subtitle: "Subtitle",
            trainer: "Trainer Name",
            image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop",
            intensity: 5,
            duration: "45 MIN",
            focus: "Focus Area",
            description: "Class description goes here."
        };
    }

    // 5. Equipment Items OR Review Items (Handle collision with 'items' key)
    if (key === 'items') {
        if (sectionType === 'Reviews') {
             return {
                id: `USER_${timestamp}`,
                name: "Reviewer Name",
                role: "Member",
                content: "Write the review content here.",
                rating: "100%",
                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
             };
        }
        if (sectionType === 'Equipment') {
            return {
                id: timestamp,
                name: "New Equipment",
                category: "Category",
                description: "Equipment description.",
                image: "https://picsum.photos/seed/strength/800/1000",
                stats: ["Stat 1", "Stat 2"]
            };
        }
    }

    // 6. Gallery Images
    if (key === 'images') {
        return {
            src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop",
            title: "New Image",
            meta: "Meta Tag"
        };
    }

    // 7. About Features
    if (key === 'features') {
        // Simple check if it's the main About section
        if (sectionType === 'About') {
             return {
                id: "00",
                title: "New Feature",
                description: "Feature description.",
                stat: "100%"
            };
        }
        // Fallback for Pricing features string array
        return "New Feature";
    }
    
    // 8. Location Schedule
    if (key === 'schedule') {
        return {
            day: "Day",
            hours: "00:00 - 00:00",
            status: "Open"
        };
    }

    // 9. Navigation Links
    if (key === 'links') {
        return {
            name: "New Link",
            href: "#"
        };
    }

    // 10. Social Media Profiles
    if (key === 'socials') {
        // Distinguish between Contact Section (has label) and Team (only platform/url)
        if (sectionType === 'Contact') {
            return { platform: "instagram", label: "New Link", url: "#" };
        }
        return { platform: "instagram", url: "#" };
    }

    // 11. Generic String Array Items (stats, specialties)
    if (key === 'stats' || key === 'specialties') {
        return "New Item";
    }

    // 12. Product Specs
    if (key === 'specs') {
        return { label: "Label", value: "Value" };
    }

    // Fallback
    return "New Item"; 
};


// Recursive Field Editor Component
const RecursiveField = ({ 
    label, 
    value, 
    onChange, 
    onDelete,
    sectionType
}: { 
    label: string; 
    value: any; 
    onChange: (val: any) => void;
    onDelete?: () => void;
    sectionType: string;
}) => {
    const [expanded, setExpanded] = useState(false);

    // 1. Handle Arrays (Lists of Items)
    if (Array.isArray(value)) {
        return (
            <div className="mb-4 border-l-2 border-white/10 pl-4">
                <div className="flex items-center justify-between mb-2">
                    <button type="button" onClick={() => setExpanded(!expanded)} className="flex items-center gap-2 text-xs font-mono uppercase text-brand hover:text-white">
                        {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />} 
                        {label} <span className="text-white/30">[{value.length}]</span>
                    </button>
                    <button 
                       type="button"
                       onClick={() => {
                          let newItem;
                          
                          // Special Check for Simple String Arrays handled inline (Pricing Features, etc.)
                          if (value.length > 0 && typeof value[0] === 'string') {
                               newItem = "New Item";
                          } else {
                               // Use Smart Template
                               newItem = getEmptyTemplate(label, sectionType);
                          }

                          onChange([...value, newItem]);
                          setExpanded(true);
                       }}
                       className="p-1 bg-white/10 hover:bg-brand hover:text-black rounded transition-colors"
                       title="Add Item"
                    >
                        <Plus size={14} />
                    </button>
                </div>
                
                {expanded && (
                    <div className="space-y-4">
                        {value.map((item, index) => {
                            // Use ID as key if available for better React performance and state management during deletions
                            const itemKey = (typeof item === 'object' && item !== null && 'id' in item) ? item.id : index;
                            
                            return (
                                <div key={itemKey} className="relative group">
                                    <RecursiveField 
                                        label={`${label} ${index + 1}`} 
                                        value={item} 
                                        sectionType={sectionType}
                                        onChange={(val) => {
                                            const newArr = [...value];
                                            newArr[index] = val;
                                            onChange(newArr);
                                        }}
                                        onDelete={() => {
                                            const newArr = value.filter((_, i) => i !== index);
                                            onChange(newArr);
                                        }}
                                    />
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        );
    }

    // 2. Handle Objects (Nested Fields)
    if (typeof value === 'object' && value !== null) {
        return (
            <div className="mb-4 bg-white/5 p-4 rounded-sm border border-white/5">
                <div className="flex justify-between items-start mb-4 border-b border-white/10 pb-2">
                   <h4 className="text-[10px] font-mono uppercase text-white/50">{label}</h4>
                   {onDelete && (
                       <button type="button" onClick={onDelete} className="text-red-500/50 hover:text-red-500"><Trash2 size={14} /></button>
                   )}
                </div>
                {Object.keys(value).map((key) => (
                    <RecursiveField 
                        key={key} 
                        label={key} 
                        value={value[key]} 
                        sectionType={sectionType}
                        onChange={(val) => onChange({ ...value, [key]: val })} 
                    />
                ))}
            </div>
        );
    }

    // 3. Handle Strings (Inputs)
    if (typeof value === 'string') {
        const isLongText = value.length > 60 || label === 'description' || label === 'content';
        const isImage = label.toLowerCase().includes('image') || label.toLowerCase().includes('src') || label.toLowerCase().includes('avatar');

        return (
            <div className="mb-3">
                <div className="flex justify-between">
                   <label className="block text-[10px] font-mono uppercase text-white/30 mb-1">{label}</label>
                   {onDelete && <button type="button" onClick={onDelete} className="text-red-500 hover:text-red-400"><Trash2 size={10} /></button>}
                </div>
                
                {isLongText ? (
                    <textarea 
                       value={value} 
                       onChange={(e) => onChange(e.target.value)}
                       className="w-full bg-black/40 border border-white/10 p-2 text-sm text-white focus:border-brand outline-none rounded-sm font-sans"
                       rows={3}
                    />
                ) : (
                    <div className="relative">
                        <input 
                           type="text" 
                           value={value} 
                           onChange={(e) => onChange(e.target.value)}
                           className="w-full bg-black/40 border border-white/10 p-2 text-sm text-white focus:border-brand outline-none rounded-sm font-sans"
                        />
                        {isImage && value.startsWith('http') && (
                            <img src={value} alt="Preview" className="w-8 h-8 object-cover absolute right-1 top-1 rounded-sm border border-white/20" />
                        )}
                    </div>
                )}
            </div>
        );
    }

    // 4. Handle Numbers
    if (typeof value === 'number') {
        return (
            <div className="mb-3">
                 <div className="flex justify-between">
                   <label className="block text-[10px] font-mono uppercase text-white/30 mb-1">{label}</label>
                   {onDelete && <button type="button" onClick={onDelete} className="text-red-500 hover:text-red-400"><Trash2 size={10} /></button>}
                </div>
                <input 
                   type="number" 
                   value={value} 
                   onChange={(e) => onChange(Number(e.target.value))}
                   className="w-full bg-black/40 border border-white/10 p-2 text-sm text-white focus:border-brand outline-none rounded-sm font-mono"
                />
            </div>
        );
    }

    // 5. Handle Booleans
    if (typeof value === 'boolean') {
         return (
            <div className="mb-3 flex items-center gap-3">
                <input 
                   type="checkbox" 
                   checked={value} 
                   onChange={(e) => onChange(e.target.checked)}
                   className="w-4 h-4 accent-brand"
                />
                <label className="block text-[10px] font-mono uppercase text-white/50">{label}</label>
            </div>
        );
    }

    return null;
};

export const Dashboard = () => {
  const { config, submissions, updateThemeColor, updateNavigation, toggleSectionVisibility, reorderSections, updateSection, deleteSubmission, logout, setView } = useSite();
  const [activeTab, setActiveTab] = useState<'sections' | 'theme' | 'navigation' | 'inbox'>('sections');
  const [editingSection, setEditingSection] = useState<Section | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'contact' | 'order' | 'membership'>('all');

  // Show System Cursor in Dashboard
  useEffect(() => {
    document.body.style.cursor = 'auto';
    return () => { document.body.style.cursor = 'none'; };
  }, []);

  const moveSection = (index: number, direction: 'up' | 'down') => {
    const newSections = [...config.sections];
    if (direction === 'up' && index > 0) {
      [newSections[index], newSections[index - 1]] = [newSections[index - 1], newSections[index]];
    } else if (direction === 'down' && index < newSections.length - 1) {
      [newSections[index], newSections[index + 1]] = [newSections[index + 1], newSections[index]];
    }
    reorderSections(newSections);
  };

  const handleEditSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingSection) {
      updateSection(editingSection.id, editingSection.content);
      setEditingSection(null);
    }
  };

  const filteredSubmissions = submissions.filter(s => filterType === 'all' || s.type === filterType);

  return (
    <div className="min-h-screen bg-black flex font-sans text-white">
      {/* Sidebar */}
      <div className="w-64 bg-neutral-900 border-r border-white/10 flex flex-col fixed h-full z-10">
         <div className="p-6 border-b border-white/10">
            <h1 className="font-display text-2xl font-bold uppercase italic tracking-tight">KINE<span className="text-brand">TIC</span> <span className="text-white/40 text-sm not-italic font-sans">CMS</span></h1>
         </div>
         
         <div className="flex-1 py-6 space-y-2">
            <button 
               onClick={() => setActiveTab('sections')} 
               className={`w-full px-6 py-3 flex items-center gap-3 text-sm uppercase font-bold tracking-wider transition-colors ${activeTab === 'sections' ? 'bg-white/5 text-brand border-r-2 border-brand' : 'text-white/50 hover:text-white'}`}
            >
               <Layers size={18} /> Sections
            </button>
            <button 
               onClick={() => setActiveTab('navigation')} 
               className={`w-full px-6 py-3 flex items-center gap-3 text-sm uppercase font-bold tracking-wider transition-colors ${activeTab === 'navigation' ? 'bg-white/5 text-brand border-r-2 border-brand' : 'text-white/50 hover:text-white'}`}
            >
               <Compass size={18} /> Navigation
            </button>
            <button 
               onClick={() => setActiveTab('theme')} 
               className={`w-full px-6 py-3 flex items-center gap-3 text-sm uppercase font-bold tracking-wider transition-colors ${activeTab === 'theme' ? 'bg-white/5 text-brand border-r-2 border-brand' : 'text-white/50 hover:text-white'}`}
            >
               <Palette size={18} /> Appearance
            </button>
            <button 
               onClick={() => setActiveTab('inbox')} 
               className={`w-full px-6 py-3 flex items-center gap-3 text-sm uppercase font-bold tracking-wider transition-colors ${activeTab === 'inbox' ? 'bg-white/5 text-brand border-r-2 border-brand' : 'text-white/50 hover:text-white'}`}
            >
               <Inbox size={18} /> Submissions 
               {submissions.length > 0 && <span className="ml-auto bg-brand text-black text-[10px] px-2 py-0.5 rounded-full">{submissions.length}</span>}
            </button>
         </div>

         <div className="p-6 border-t border-white/10 space-y-3 bg-neutral-900">
             <button onClick={() => setView('site')} className="w-full flex items-center gap-3 text-white/50 hover:text-white transition-colors text-xs uppercase font-bold">
                 <Globe size={16} /> View Website
             </button>
             <button onClick={logout} className="w-full flex items-center gap-3 text-red-500/70 hover:text-red-500 transition-colors text-xs uppercase font-bold">
                 <LogOut size={16} /> Logout
             </button>
         </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen ml-64">
         {/* Top Bar */}
         <div className="h-16 border-b border-white/10 flex items-center justify-between px-8 bg-neutral-900/50 backdrop-blur-sm sticky top-0 z-20">
             <h2 className="text-xl font-bold uppercase tracking-wide">
                 {activeTab === 'sections' && 'Content Management'}
                 {activeTab === 'navigation' && 'Menu & Logo'}
                 {activeTab === 'theme' && 'Global Styling'}
                 {activeTab === 'inbox' && 'Message Center'}
             </h2>
             <div className="flex items-center gap-4">
                 <div className="w-2 h-2 rounded-full bg-brand animate-pulse" />
                 <span className="font-mono text-xs text-white/50 uppercase">System Online</span>
             </div>
         </div>

         {/* Content Area */}
         <div className="flex-1 p-8 relative">
            
            {/* --- SECTIONS PANEL --- */}
            {activeTab === 'sections' && (
              <div className="max-w-5xl mx-auto pb-20">
                 {editingSection ? (
                   <div className="bg-neutral-900 border border-white/10 rounded-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
                      <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5 sticky top-0 z-10 backdrop-blur-md">
                         <h3 className="font-bold uppercase text-brand flex items-center gap-2"><Edit2 size={16} /> Edit {editingSection.id}</h3>
                         <div className="flex gap-4">
                            <button type="button" onClick={() => setEditingSection(null)} className="px-4 py-2 border border-white/10 text-white font-bold uppercase text-xs hover:bg-white/5">Cancel</button>
                            <button onClick={handleEditSave} className="px-4 py-2 bg-brand text-black font-bold uppercase text-xs hover:bg-white transition-colors">Save Changes</button>
                         </div>
                      </div>
                      <div className="p-8">
                         <form onSubmit={handleEditSave}>
                            {/* Pass top-level keys of content to RecursiveField */}
                            {Object.keys(editingSection.content).map(key => (
                                <RecursiveField 
                                    key={key} 
                                    label={key} 
                                    value={editingSection.content[key]} 
                                    sectionType={editingSection.type}
                                    onChange={(val) => setEditingSection({
                                        ...editingSection, 
                                        content: { ...editingSection.content, [key]: val }
                                    })}
                                />
                            ))}
                         </form>
                      </div>
                   </div>
                 ) : (
                    <div className="space-y-4">
                       <div className="flex justify-between items-center mb-6">
                           <p className="text-white/50 text-sm">Manage visibility, order, and content of homepage sections.</p>
                       </div>
                       {config.sections.map((section, index) => (
                         <div key={section.id} className="flex items-center justify-between bg-neutral-900 p-4 rounded-sm border border-white/5 hover:border-brand/50 transition-colors group">
                            <div className="flex items-center gap-6">
                               <div className="flex flex-col items-center gap-1 text-white/20">
                                   <button onClick={() => moveSection(index, 'up')} disabled={index === 0} className="hover:text-brand disabled:opacity-0 transition-colors"><ChevronUp size={16} /></button>
                                   <span className="font-mono text-xs">{index + 1}</span>
                                   <button onClick={() => moveSection(index, 'down')} disabled={index === config.sections.length - 1} className="hover:text-brand disabled:opacity-0 transition-colors"><ChevronDown size={16} /></button>
                               </div>
                               <div>
                                   <div className="flex items-center gap-3 mb-1">
                                       <span className="font-bold text-lg uppercase tracking-wider">{section.id}</span>
                                       <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-white/50 font-mono uppercase">{section.type}</span>
                                   </div>
                                   <div className="text-xs text-white/30 font-mono uppercase">
                                       {section.visible ? 'Visible' : 'Hidden'}
                                   </div>
                               </div>
                            </div>
                            <div className="flex items-center gap-2">
                               <button 
                                 onClick={() => toggleSectionVisibility(section.id)} 
                                 className={`p-3 rounded-sm border border-white/10 hover:border-brand transition-colors ${section.visible ? 'text-white' : 'text-white/30'}`}
                                 title="Toggle Visibility"
                               >
                                  {section.visible ? <Eye size={18} /> : <EyeOff size={18} />}
                               </button>
                               <button 
                                 onClick={() => setEditingSection(section)} 
                                 className="p-3 rounded-sm border border-white/10 hover:border-brand hover:text-brand text-white transition-colors flex items-center gap-2"
                               >
                                  <Edit2 size={18} /> <span className="text-xs font-bold uppercase">Edit Content</span>
                               </button>
                            </div>
                         </div>
                       ))}
                    </div>
                 )}
              </div>
            )}

            {/* --- NAVIGATION PANEL --- */}
            {activeTab === 'navigation' && (
                <div className="max-w-4xl mx-auto">
                    <div className="bg-neutral-900 border border-white/10 rounded-sm overflow-hidden">
                        <div className="p-8 border-b border-white/10">
                            <h3 className="font-display text-2xl font-bold uppercase mb-2">Navigation Settings</h3>
                            <p className="text-white/50 text-sm">Customize the top navigation bar, including logo text and menu links.</p>
                        </div>
                        <div className="p-8">
                             <RecursiveField 
                                label="Config" 
                                value={config.navigation} 
                                sectionType="Navigation"
                                onChange={updateNavigation} 
                             />
                        </div>
                    </div>
                </div>
            )}

            {/* --- THEME PANEL --- */}
            {activeTab === 'theme' && (
               <div className="max-w-4xl mx-auto">
                  <div className="bg-neutral-900 p-8 border border-white/10 rounded-sm">
                      <h3 className="font-display text-2xl font-bold uppercase mb-6">Visual Identity</h3>
                      
                      <div className="mb-8">
                         <label className="block text-xs font-mono uppercase text-white/50 mb-4">Brand Accent Color</label>
                         <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                            {[
                               { name: 'Neon Acid', val: '226 246 9', hex: '#E2F609' },
                               { name: 'Cyber Green', val: '0 255 150', hex: '#00FF96' },
                               { name: 'Red Alert', val: '255 50 50', hex: '#FF3232' },
                               { name: 'Blue Pulse', val: '0 200 255', hex: '#00C8FF' },
                               { name: 'Neon Purple', val: '255 0 255', hex: '#FF00FF' },
                               { name: 'Orange', val: '255 150 0', hex: '#FF9600' },
                            ].map((c) => (
                               <button 
                                 key={c.name}
                                 onClick={() => updateThemeColor(c.val)} 
                                 className={`group relative h-24 rounded-sm border transition-all ${config.themeColor === c.val ? 'border-brand ring-2 ring-brand/50 ring-offset-2 ring-offset-black' : 'border-white/10 hover:border-white/50'}`}
                                 style={{ backgroundColor: c.hex }}
                               >
                                  <span className="absolute bottom-2 left-2 text-[10px] font-bold text-black bg-white/50 backdrop-blur-sm px-1 uppercase">{c.name}</span>
                               </button>
                            ))}
                         </div>
                      </div>
                      
                      <div className="p-4 bg-white/5 border border-white/10 rounded-sm flex items-center gap-4">
                          <div className="w-12 h-12 bg-brand rounded-full animate-pulse shadow-[0_0_20px_rgb(var(--color-brand))] flex items-center justify-center">
                              <Globe className="text-black" size={20} />
                          </div>
                          <div>
                              <p className="font-bold text-white uppercase">Preview</p>
                              <p className="text-xs text-white/50">This color will be applied globally to buttons, highlights, and glow effects.</p>
                          </div>
                      </div>
                  </div>
               </div>
            )}

            {/* --- INBOX PANEL --- */}
            {activeTab === 'inbox' && (
               <div className="max-w-4xl mx-auto">
                   <div className="flex gap-4 mb-6">
                        {['all', 'order', 'membership', 'contact'].map(type => (
                            <button 
                                key={type}
                                onClick={() => setFilterType(type as any)}
                                className={`px-4 py-2 uppercase font-bold text-xs rounded-sm border transition-all ${filterType === type ? 'bg-brand text-black border-brand' : 'text-white/50 border-white/10 hover:border-white/30'}`}
                            >
                                {type === 'all' ? 'All Messages' : type + 's'}
                            </button>
                        ))}
                   </div>

                  {filteredSubmissions.length === 0 ? (
                      <div className="text-center py-20 border border-dashed border-white/10 rounded-sm">
                          <Inbox size={48} className="mx-auto text-white/20 mb-4" />
                          <p className="text-white/50 uppercase font-bold">No transmissions found</p>
                      </div>
                  ) : (
                      <div className="space-y-4">
                         {filteredSubmissions.map(sub => (
                            <div key={sub.id} className="bg-neutral-900 p-6 rounded-sm border border-white/10 hover:border-brand/30 transition-colors">
                               <div className="flex justify-between items-start mb-4">
                                  <div className="flex items-center gap-3">
                                     <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-sm border ${
                                        sub.type === 'order' ? 'bg-brand text-black border-brand' : 
                                        sub.type === 'membership' ? 'bg-blue-500 text-black border-blue-500' : 'bg-white/10 border-white/20'
                                     }`}>
                                        {sub.type}
                                     </span>
                                     <span className="text-xs font-mono text-white/40">{new Date(sub.date).toLocaleString()}</span>
                                  </div>
                                  <button onClick={() => deleteSubmission(sub.id)} className="text-white/30 hover:text-red-500 transition-colors p-2"><Trash2 size={16} /></button>
                               </div>
                               <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-8 text-sm">
                                  {Object.entries(sub.data).map(([k, v]) => (
                                     <div key={k} className="flex flex-col border-b border-white/5 pb-2 last:border-0 last:pb-0">
                                        <span className="text-[10px] text-white/40 uppercase font-mono mb-0.5">{k}</span>
                                        <span className="text-white font-medium">{String(v)}</span>
                                     </div>
                                  ))}
                               </div>
                            </div>
                         ))}
                      </div>
                  )}
               </div>
            )}
         </div>
      </div>
    </div>
  );
};
