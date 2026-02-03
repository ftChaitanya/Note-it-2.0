// src/components/ViewPaste.jsx
import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";

const ViewPaste = () => {
  const { id } = useParams();
  const allPastes = useSelector((state) => state.paste.pastes);

  // Find the specific paste by ID
  const paste = allPastes.find((p) => p._id === id);

  const handleCopy = () => {
    if (paste?.content) {
      navigator.clipboard.writeText(paste.content);
      toast.success("Copied to Clipboard");
    }
  };

  if (!paste) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-center">
          <p className="text-slate-300 text-2xl font-bold mb-2">😕 Note not found</p>
          <p className="text-slate-400">The note you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <input
          className="w-full md:flex-1 px-4 py-3 rounded-xl bg-slate-700/50 border border-slate-600 text-white cursor-not-allowed outline-none transition-all backdrop-blur-sm"
          type="text"
          value={paste.title}
          disabled
          placeholder="Title"
        />
        
        <button 
          onClick={handleCopy}
          className="w-full md:w-auto px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-blue-500/50 shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
          </svg>
          📋 Copy Content
        </button>
      </div>

      <div className="relative">
        <div className="absolute top-4 right-6 text-xs font-bold text-blue-400 uppercase tracking-widest bg-slate-700/50 px-3 py-1 rounded-lg">
          🔒 Read Only
        </div>
        <textarea
          className="w-full min-h-[500px] p-6 rounded-2xl bg-slate-700/50 border border-slate-600 text-slate-100 cursor-not-allowed outline-none resize-none leading-relaxed shadow-inner backdrop-blur-sm"
          value={paste.content}
          disabled
          placeholder="No content available"
          rows={20}
        />
      </div>
    </div>
  );
};

export default ViewPaste;