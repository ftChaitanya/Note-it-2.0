// src/components/Home.jsx
import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId);
      if (paste) {
        setTitle(paste.title);
        setValue(paste.content);
      }
    }
  }, [pasteId, allPastes]);

  const handleAction = () => {
    const paste = {
      title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };
    if (pasteId) dispatch(updateToPastes(paste));
    else dispatch(addToPastes(paste));

    setTitle("");
    setValue("");
    setSearchParams({});
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex gap-4 items-center">
        <input
          className="flex-1 px-5 py-3 rounded-xl bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all backdrop-blur-sm"
          type="text"
          placeholder="Give your note a title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button 
          onClick={handleAction}
          className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-blue-500/50 shadow-lg active:scale-95 transition-all whitespace-nowrap"
        >
          {pasteId ? "✏️ Update" : "💾 Save"}
        </button>
      </div>

      <div className="relative">
        <textarea
          className="w-full min-h-[500px] p-6 rounded-2xl bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 shadow-inner focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none transition-all leading-relaxed backdrop-blur-sm"
          value={value}
          placeholder="✨ Start typing your ideas here..."
          onChange={(e) => setValue(e.target.value)}
        />
        <div className="absolute bottom-4 right-4 text-xs text-slate-400 pointer-events-none">
          {value.length} characters
        </div>
      </div>
    </div>
  );
};

export default Home;