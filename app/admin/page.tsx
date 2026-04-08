'use client';

import { useState, useEffect } from 'react';
import { getProjectsData, saveProjectsData } from '../actions/projects';
import { Project, ProjectSection, SectionType } from '@/data/projects';
import { Plus, Trash2, GripVertical, Save, LogOut } from 'lucide-react';
import { motion, Reorder } from 'framer-motion';

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [data, setData] = useState<{ projects: Project[], illustrations: any[] } | null>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isLoggedIn) {
      loadData();
    }
  }, [isLoggedIn]);

  async function loadData() {
    const d = await getProjectsData();
    setData(d);
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple password check - in production use env vars and proper auth
    if (password === 'benweeks') {
      setIsLoggedIn(true);
    } else {
      alert('Wrong password');
    }
  };

  const saveAll = async () => {
    if (!data) return;
    setLoading(true);
    await saveProjectsData(data);
    setLoading(false);
    alert('Progress Saved Successfully');
  };

  const updateProject = (updated: Project) => {
    if (!data) return;
    const newProjects = data.projects.map(p => p.slug === updated.slug ? updated : p);
    setData({ ...data, projects: newProjects });
    setActiveProject(updated);
  };

  if (!isLoggedIn) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-color)' }}>
        <form onSubmit={handleLogin} style={{ padding: '3rem', border: '1px solid var(--border-color)', borderRadius: '24px', background: 'rgba(255,255,255,0.02)', width: '400px' }}>
          <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Admin Access</h1>
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-primary)', marginBottom: '1.5rem' }}
          />
          <button type="submit" style={{ width: '100%', padding: '1rem', borderRadius: '12px', background: 'var(--accent)', color: 'white', fontWeight: 600, border: 'none', cursor: 'pointer' }}>
            Enter Portfolio CMS
          </button>
        </form>
      </div>
    );
  }

  if (!data) return <div style={{ padding: '5rem', textAlign: 'center' }}>Loading Data...</div>;

  return (
    <main style={{ padding: '5rem 2rem', background: 'var(--bg-color)', minHeight: '100vh' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '4rem' }}>
        
        {/* Sidebar */}
        <aside>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.5rem' }}>Projects</h2>
            <button onClick={saveAll} disabled={loading} style={{ background: 'var(--accent)', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Save size={16} /> {loading ? 'Saving...' : 'Save'}
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {data.projects.map(p => (
              <button 
                key={p.slug} 
                onClick={() => setActiveProject(p)}
                style={{ 
                  textAlign: 'left', 
                  padding: '1rem', 
                  borderRadius: '12px', 
                  border: '1px solid var(--border-color)', 
                  background: activeProject?.slug === p.slug ? 'var(--accent)' : 'transparent',
                  color: activeProject?.slug === p.slug ? 'white' : 'var(--text-primary)',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {p.title}
              </button>
            ))}
          </div>
        </aside>

        {/* Content Area */}
        <section>
          {!activeProject ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '400px', opacity: 0.5, border: '2px dashed var(--border-color)', borderRadius: '24px' }}>
              Select a project to edit
            </div>
          ) : (
            <ProjectEditor 
              project={activeProject} 
              onUpdate={updateProject} 
            />
          )}
        </section>
      </div>
    </main>
  );
}

function ProjectEditor({ project, onUpdate }: { project: Project, onUpdate: (p: Project) => void }) {
  const addSection = (type: SectionType) => {
    const newSection: ProjectSection = { type, content: type === 'text' || type === 'intro' ? 'New text content here...' : '' };
    onUpdate({ ...project, sections: [...project.sections, newSection] });
  };

  const removeSection = (index: number) => {
    const newSections = [...project.sections];
    newSections.splice(index, 1);
    onUpdate({ ...project, sections: newSections });
  };

  const updateSection = (index: number, updated: ProjectSection) => {
    const newSections = [...project.sections];
    newSections[index] = updated;
    onUpdate({ ...project, sections: newSections });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
      <header style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', opacity: 0.6, marginBottom: '0.5rem' }}>Project Title</label>
            <input 
              value={project.title} 
              onChange={(e) => onUpdate({ ...project, title: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-primary)', fontSize: '1.2rem', fontWeight: 600 }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', opacity: 0.6, marginBottom: '0.5rem' }}>Role</label>
            <input 
              value={project.role} 
              onChange={(e) => onUpdate({ ...project, role: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-primary)' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', opacity: 0.6, marginBottom: '0.5rem' }}>Client</label>
            <input 
              value={project.client} 
              onChange={(e) => onUpdate({ ...project, client: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-primary)' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', opacity: 0.6, marginBottom: '0.5rem' }}>Category</label>
            <input 
              value={project.category} 
              onChange={(e) => onUpdate({ ...project, category: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-primary)' }}
            />
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <input 
            type="checkbox" 
            checked={project.isHighContrast} 
            onChange={(e) => onUpdate({ ...project, isHighContrast: e.target.checked })}
          />
          <span style={{ fontSize: '0.9rem' }}>Enable Glare Reduction (for white-background images)</span>
        </div>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Modular Layout Sections</h3>
        <div style={{ border: '1px solid var(--border-color)', borderRadius: '24px', padding: '1.5rem', background: 'rgba(255,255,255,0.01)' }}>
          <Reorder.Group axis="y" values={project.sections} onReorder={(newSections) => onUpdate({ ...project, sections: newSections })} style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {project.sections.map((section, idx) => (
              <Reorder.Item key={idx} value={section} style={{ background: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1.5rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <div style={{ cursor: 'grab', opacity: 0.3, paddingTop: '0.5rem' }}><GripVertical size={20} /></div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em', opacity: 0.5 }}>{section.type}</span>
                    <button onClick={() => removeSection(idx)} style={{ background: 'none', border: 'none', color: '#ff4d4d', cursor: 'pointer' }}><Trash2 size={16} /></button>
                  </div>
                  
                  {section.type === 'text' || section.type === 'intro' ? (
                    <textarea 
                      value={section.content} 
                      onChange={(e) => updateSection(idx, { ...section, content: e.target.value })}
                      style={{ width: '100%', minHeight: '100px', background: 'transparent', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '1rem', color: 'var(--text-primary)', fontFamily: 'inherit', lineHeight: 1.5 }}
                    />
                  ) : section.type === 'image' ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <input 
                        value={section.src?.join(', ')} 
                        onChange={(e) => updateSection(idx, { ...section, src: e.target.value.split(',').map(s => s.trim()) })}
                        placeholder="/projects/scraped/image.jpg (Comma separated for grid)"
                        style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-primary)' }}
                      />
                      <select 
                        value={section.layout} 
                        onChange={(e) => updateSection(idx, { ...section, layout: e.target.value as any })}
                        style={{ padding: '0.5rem', background: 'transparent', color: 'var(--text-primary)', borderRadius: '8px', border: '1px solid var(--border-color)' }}
                      >
                        <option value="full">Full Width</option>
                        <option value="grid">Grid (2 columns)</option>
                        <option value="contained">Contained</option>
                        <option value="split">Split (Text + Image)</option>
                      </select>
                    </div>
                  ) : section.type === 'video' ? (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 150px', gap: '1rem' }}>
                       <input 
                        value={section.videoId} 
                        onChange={(e) => updateSection(idx, { ...section, videoId: e.target.value })}
                        placeholder="Vimeo ID (e.g. 768134762)"
                        style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-primary)' }}
                      />
                      <select 
                        value={section.videoType} 
                        onChange={(e) => updateSection(idx, { ...section, videoType: e.target.value as any })}
                        style={{ padding: '0.5rem', background: 'transparent', color: 'var(--text-primary)', borderRadius: '8px', border: '1px solid var(--border-color)' }}
                      >
                        <option value="vimeo">Vimeo</option>
                        <option value="local">Local</option>
                      </select>
                    </div>
                  ) : null}
                </div>
              </Reorder.Item>
            ))}
          </Reorder.Group>
          
          <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button onClick={() => addSection('text')} style={btnSecondaryStyle}>+ Add Text</button>
            <button onClick={() => addSection('image')} style={btnSecondaryStyle}>+ Add Image/Grid</button>
            <button onClick={() => addSection('video')} style={btnSecondaryStyle}>+ Add Video</button>
            <button onClick={() => addSection('spacer')} style={btnSecondaryStyle}>+ Add Spacer</button>
          </div>
        </div>
      </div>
    </div>
  );
}

const btnSecondaryStyle = {
  background: 'transparent',
  border: '1px solid var(--border-color)',
  padding: '0.75rem 1.5rem',
  borderRadius: '12px',
  color: 'var(--text-primary)',
  cursor: 'pointer',
  fontSize: '0.9rem',
  fontWeight: 500
};
