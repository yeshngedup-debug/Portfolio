'use client';
import { useState, useCallback, useRef, useEffect } from 'react';

export default function CMSEditor() {
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedTextField, setSelectedTextField] = useState<string | null>(null);
  const [projects, setProjects] = useState([
    { id: '1', name: 'LHAKGAY', type: 'Web Platform', link: '#', blurDataUrl: '/assets/images/logo.webp' },
    { id: '2', name: 'RIGPEL', type: 'Web Platform', link: '#', blurDataUrl: '/assets/images/logo.webp' },
    { id: '3', name: 'Phudro Goenpa', type: 'Web Platform', link: 'https://heritage-r6p0.onrender.com/', blurDataUrl: '/assets/images/heritage.webp' },
    { id: '4', name: 'Project 04', type: 'Coming Soon', link: '#', blurDataUrl: '/assets/images/logo.webp' },
    { id: '5', name: 'Project 05', type: 'Coming Soon', link: '#', blurDataUrl: '/assets/images/logo.webp' },
  ]);
  const [fontSize, setFontSize] = useState(16);
  const [wordSize, setWordSize] = useState(1);
  const sanitizeText = (text: string): string => {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  const isValidUrl = (url: string, allowEmpty = true): boolean => {
    if (allowEmpty && (!url || url === '#' || url.trim() === '')) return true;
    try {
      const parsed = new URL(url);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  };

  const isValidBlurUrl = (url: string): boolean => {
    if (!url || url.trim() === '') return true;
    if (url.startsWith('/assets/')) return true;
    try {
      const parsed = new URL(url);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  };

  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectType, setNewProjectType] = useState('Web Platform');
  const [newProjectLink, setNewProjectLink] = useState('#');
  const [newProjectBlur, setNewProjectBlur] = useState('');
  const dragSourceRef = useRef(-1);
  const [dragSourceIndex, setDragSourceIndex] = useState(-1);
  const [editText, setEditText] = useState('');

  const handleTextFieldChange = useCallback((id: string, value?: string) => {
    if (value !== undefined) {
      setEditText(value);
    } else if (id) {
      setEditText(id);
    }
    setSelectedTextField(id);
    setIsEditMode(true);
  }, []);

  const handleFontSizeChange = useCallback((size: number) => {
    setFontSize(size);
    setIsEditMode(true);
  }, []);

  const handleWordSizeChange = useCallback((size: number) => {
    setWordSize(size);
    setIsEditMode(true);
  }, []);

  const handleAddProject = useCallback(() => {
    const trimmedName = newProjectName.trim();
    if (!trimmedName) return;
    const link = isValidUrl(newProjectLink) ? newProjectLink.trim() : '#';
    const blur = isValidBlurUrl(newProjectBlur) ? newProjectBlur.trim() : '/assets/images/logo.webp';
    setProjects((prev) => [...prev, {
      id: Date.now().toString(),
      name: sanitizeText(trimmedName),
      type: newProjectType,
      link: link,
      blurDataUrl: blur || '/assets/images/logo.webp',
    }]);
    setNewProjectName('');
    setNewProjectType('Web Platform');
    setNewProjectLink('#');
    setNewProjectBlur('');
  }, [newProjectName, newProjectType, newProjectLink, newProjectBlur]);

  const handleDragStart = useCallback((index: number) => {
    dragSourceRef.current = index;
    setDragSourceIndex(index);
  }, []);

  const handleDragEnd = useCallback((index: number) => {
    const src = dragSourceRef.current;
    if (src !== -1 && src !== index) {
      const sorted = [...projects];
      const moved = sorted.splice(src, 1)[0];
      if (moved) {
        sorted.splice(index, 0, moved);
        setProjects(sorted);
      }
    }
    dragSourceRef.current = -1;
    setDragSourceIndex(-1);
  }, [projects]);

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">CMS Editor</h1>
        <p className="text-gray-600">Edit the admin homepage and related sections</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
        <h3 className="font-semibold text-gray-800 mb-3">Project Sequence</h3>
        <div className="space-y-2">
          {projects.map((proj, idx) => (
            <div
              key={proj.id}
              onClick={() => {
                const src = dragSourceRef.current;
                if (src === -1) {
                  handleDragStart(idx);
                } else if (src === idx) {
                  dragSourceRef.current = -1;
                  setDragSourceIndex(-1);
                } else {
                  handleDragEnd(idx);
                }
              }}
              className={`cursor-grabber px-4 py-2 rounded-md transition-colors ${dragSourceIndex === idx ? 'bg-blue-50 border-b-2 border-blue-200' : 'hover:bg-gray-50'}`}
            >
              {/* eslint-disable react/no-danger */}
              <span className="text-sm font-medium" dangerouslySetInnerHTML={{ __html: sanitizeText(proj.name) }}></span>
              {/* eslint-enable react/no-danger */}
              <span className="text-xs text-gray-500 ml-1">#{idx + 1}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
        <h3 className="font-semibold text-gray-800 mb-3">Add New Project</h3>
        <div className="space-y-3">
          <input
            type="text"
            value={newProjectName}
            onChange={(e) => setNewProjectName(e.target.value)}
            placeholder="Project name..."
            className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={newProjectType}
            onChange={(e) => setNewProjectType(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Web Platform">Web Platform</option>
            <option value="Service">Service</option>
            <option value="Work">Work</option>
          </select>
          <input
            type="text"
            value={newProjectLink}
            onChange={(e) => {
              const val = e.target.value;
              if (val === '' || val === '#' || isValidUrl(val)) {
                setNewProjectLink(val);
              }
            }}
            placeholder="URL (optional)"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            value={newProjectBlur}
            onChange={(e) => {
              const val = e.target.value;
              if (val === '' || isValidBlurUrl(val)) {
                setNewProjectBlur(val);
              }
            }}
            placeholder="Blur image URL (optional)"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleAddProject}
            disabled={!newProjectName.trim()}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed"
          >
            Add Project
          </button>
        </div>
      </div>

      {isEditMode && selectedTextField && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl w-full">
            <h3 className="font-semibold mb-4">Edit: {/* eslint-disable react/no-danger */}<span dangerouslySetInnerHTML={{ __html: sanitizeText(selectedTextField || '') }}></span>{/* eslint-enable react/no-danger */}</h3>
            <div className="space-y-3">
              <input
                type="text"
                value={editText}
                onChange={(e) => handleTextFieldChange(selectedTextField || '', e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button onClick={() => setIsEditMode(false)} className="ml-auto px-3 py-1 bg-gray-200 rounded hover:bg-gray-300">Close</button>
              <div className="flex gap-3">
                <span className="text-sm text-gray-500">Font Size:</span>
                <input
                  type="range"
                  min="12"
                  max="24"
                  value={fontSize}
                  onChange={(e) => handleFontSizeChange(parseInt(e.target.value))}
                  className="w-auto"
                />
                <span className="text-sm text-gray-500">{fontSize}px</span>
              </div>
              <div className="flex gap-3">
                <span className="text-sm text-gray-500">Word Size:</span>
                <input
                  type="range"
                  min="1"
                  max="3"
                  value={wordSize}
                  onChange={(e) => handleWordSizeChange(parseInt(e.target.value))}
                  className="w-auto"
                />
                <span className="text-sm text-gray-500">{wordSize}x</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
