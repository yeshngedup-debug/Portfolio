'use client';
import { useState } from 'react';
import HomePage from '@/components/HomePage';

export default function VisualEditor() {
  const [mode, setMode] = useState<'view' | 'edit'>('edit');
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [textValue, setTextValue] = useState('');
  const [fontPx, setFontPx] = useState(16);

  const sections = [
    { id: 'hero', label: 'Hero / Title' },
    { id: 'services', label: 'Services' },
    { id: 'works', label: 'Projects' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen bg-[#161614] relative">
      {/* Simple toolbar — no sub-section links */}
      <div className="sticky top-0 z-50 flex gap-4 px-4 py-3 bg-black/90 border-b border-white/10 items-center">
        <span className="font-bold text-white text-sm">Admin — Website Editor</span>
        <span className="text-xs text-amber-400">WordPress-style</span>
        <div className="ml-auto flex gap-2">
          <button
            onClick={() => setMode('view')}
            className={`px-3 py-1 rounded text-xs font-bold ${mode === 'view' ? 'bg-white text-black' : 'bg-white/10 text-white'}`}
          >
            Preview
          </button>
          <button
            onClick={() => setMode('edit')}
            className={`px-3 py-1 rounded text-xs font-bold ${mode === 'edit' ? 'bg-amber-400 text-black' : 'bg-white/10 text-white'}`}
          >
            Edit
          </button>
        </div>
      </div>

      {/* Edit panel — appears only in edit mode */}
      {mode === 'edit' && (
        <div className="fixed top-14 left-4 z-50 bg-black border border-amber-400 rounded-xl shadow-2xl p-4 w-80">
          <h3 className="text-xs uppercase text-amber-300 font-bold mb-3">Edit Section</h3>
          <div className="flex flex-wrap gap-2 mb-3">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => { setSelectedSection(s.id); setTextValue(s.label); }}
                className={`px-2 py-1 rounded text-xs ${selectedSection === s.id ? 'bg-amber-400 text-black font-bold' : 'bg-white/10 text-white hover:bg-white/20'}`}
              >
                {s.label}
              </button>
            ))}
          </div>
          {selectedSection && (
            <>
              <label className="text-xs text-white/60 block mb-1">Wordings</label>
              <textarea
                value={textValue}
                onChange={(e) => setTextValue(e.target.value)}
                className="w-full bg-[#232322] border border-white/20 rounded px-3 py-2 text-white text-sm mb-3 h-20 focus:outline-none focus:border-amber-400"
              />
              <label className="text-xs text-white/60 block mb-1">Font Size</label>
              <input
                type="range"
                min="10"
                max="48"
                value={fontPx}
                onChange={(e) => setFontPx(parseInt(e.target.value))}
                className="w-full mb-3"
              />
              <span className="text-xs text-white/40">{fontPx}px</span>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => { alert('Saved: ' + selectedSection + ' — ' + textValue.slice(0, 20) + '... (font ' + fontPx + 'px)'); }}
                  className="bg-amber-400 text-black px-3 py-1.5 rounded text-xs font-bold hover:bg-amber-300"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setSelectedSection(null)}
                  className="bg-white/10 text-white px-3 py-1.5 rounded text-xs hover:bg-white/20"
                >
                  Clear
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Site preview */}
      <div className="relative">
        <HomePage />
      </div>

      {/* Simple footer note */}
      <div className="px-4 py-3 text-xs text-white/30 text-center">
        Click Edit → select section → change wordings/font → Save
      </div>
    </div>
  );
}
