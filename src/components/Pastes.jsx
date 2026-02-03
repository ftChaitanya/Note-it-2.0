// src/components/Pastes.jsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";

const Pastes = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sharing Logic
  const handleShare = (paste) => {
    const shareUrl = `${window.location.origin}/pastes/${paste?._id}`;
    
    if (navigator.share) {
      navigator.share({
        title: paste.title,
        text: `Check out my note: ${paste.title}`,
        url: shareUrl,
      })
      .then(() => toast.success("Shared successfully!"))
      .catch((error) => console.log('Error sharing', error));
    } else {
      navigator.clipboard.writeText(shareUrl);
      toast.success("Link copied to clipboard!");
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="relative">
        <svg className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.35-4.35"></path></svg>
        <input
          className="w-full pl-12 pr-5 py-3 rounded-xl bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all backdrop-blur-sm"
          type="text"
          placeholder="🔍 Search your notes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredData.length > 0 ? (
          filteredData.map((paste) => (
            <div key={paste?._id} className="group p-5 bg-gradient-to-br from-slate-700/50 to-slate-800/50 border border-slate-600/50 rounded-xl shadow-lg hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 backdrop-blur-sm flex flex-col gap-3 hover:border-blue-500/50">
              <div className="flex justify-between items-start gap-2">
                <h3 className="text-lg font-bold text-white line-clamp-1 group-hover:text-blue-300 transition-colors">{paste.title}</h3>
                <span className="text-xs text-slate-400 whitespace-nowrap">
                  {new Date(paste.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </div>
              
              <p className="text-slate-300 text-sm line-clamp-3 leading-relaxed">
                {paste.content}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto pt-3 border-t border-slate-600/50 items-center">
                <a href={`/?pasteId=${paste?._id}`} className="px-3 py-1.5 text-blue-400 hover:bg-blue-500/20 rounded-lg text-xs font-semibold transition-colors">✏️ Edit</a>
                <a href={`/pastes/${paste?._id}`} className="px-3 py-1.5 text-cyan-400 hover:bg-cyan-500/20 rounded-lg text-xs font-semibold transition-colors">👁️ View</a>
                <button 
                  onClick={() => dispatch(removeFromPastes(paste?._id))} 
                  className="px-3 py-1.5 text-red-400 hover:bg-red-500/20 rounded-lg text-xs font-semibold transition-colors"
                >
                  🗑️ Delete
                </button>
                
                <button 
                  onClick={() => handleShare(paste)}
                  className="px-3 py-1.5 text-purple-400 hover:bg-purple-500/20 rounded-lg text-xs font-semibold transition-colors"
                >
                  📤 Share
                </button>

                <button
                  onClick={() => {
                    navigator.clipboard.writeText(paste?.content);
                    toast.success("Copied!");
                  }}
                  className="ml-auto p-1.5 text-slate-400 hover:text-white hover:bg-slate-600/50 rounded-lg transition-colors"
                  title="Copy Content"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-slate-400 col-span-full py-16 text-lg">🔍 No notes found matching your search.</p>
        )}
      </div>
    </div>
  );
};

export default Pastes;