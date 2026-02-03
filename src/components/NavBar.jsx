// src/components/NavBar.jsx
import { NavLink } from 'react-router-dom';

const NavBar = () => {
  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg transition-all duration-300 font-semibold ${
      isActive 
      ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/50" 
      : "text-slate-300 hover:text-white hover:bg-slate-700/50"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-slate-900 to-slate-800 backdrop-blur-md border-b border-blue-500/20 py-4 shadow-2xl">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            NoteIt
          </h1>
        </div>
        <div className="flex gap-3">
          <NavLink to="/" className={linkClass}>📝 Home</NavLink>
          <NavLink to="/pastes" className={linkClass}>📚 My Notes</NavLink>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;