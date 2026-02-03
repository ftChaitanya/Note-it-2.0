// src/App.jsx
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import Home from './components/Home';
import NavBar from './components/NavBar';
import Pastes from './components/Pastes';
import ViewPaste from './components/ViewPaste';

// Layout wrapper to keep NavBar consistent
const Layout = () => (
  <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-900">
    <NavBar />
    <main className="max-w-6xl mx-auto p-6 pt-8">
      <Outlet />
    </main>
  </div>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/pastes", element: <Pastes /> },
      { path: "/pastes/:id", element: <ViewPaste /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;