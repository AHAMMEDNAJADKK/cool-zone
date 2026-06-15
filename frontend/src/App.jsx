import { useStore } from './store/store';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LiveChatWidget from './components/LiveChatWidget';

// Pages
import Home from './pages/Home';
import Services from './pages/Services';
import Packages from './pages/Packages';
import Warranty from './pages/Warranty';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import Gallery from './pages/Gallery';
import Reviews from './pages/Reviews';
import Emergency from './pages/Emergency';
import Book from './pages/Book';
import Confirmation from './pages/Confirmation';
import Track from './pages/Track';
import Contact from './pages/Contact';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  const currentPath = useStore((state) => state.currentPath);

  // Simple client-side router view resolver
  const renderView = () => {
    if (currentPath === '/') return <Home />;
    if (currentPath === '/services') return <Services />;
    if (currentPath === '/packages') return <Packages />;
    if (currentPath === '/warranty') return <Warranty />;
    if (currentPath === '/blog') return <Blog />;
    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.substring(6);
      return <BlogDetail slug={slug} />;
    }
    if (currentPath === '/gallery') return <Gallery />;
    if (currentPath === '/reviews') return <Reviews />;
    if (currentPath === '/emergency') return <Emergency />;
    if (currentPath === '/book') return <Book />;
    if (currentPath === '/book/confirmation') return <Confirmation />;
    if (currentPath === '/track') return <Track />;
    if (currentPath === '/contact') return <Contact />;
    if (currentPath === '/admin/login') return <AdminLogin />;
    if (currentPath === '/admin/dashboard') return <AdminDashboard />;

    // Fallback Home
    return <Home />;
  };

  // Skip global layout for admin dashboard to allow a clean full-screen portal
  const isAdminDashboard = currentPath === '/admin/dashboard';

  if (isAdminDashboard) {
    return (
      <div className="min-h-screen bg-gray-100 antialiased">
        {renderView()}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-dark-blue antialiased">
      <Navbar />
      <main className="flex-grow pt-20">
        {renderView()}
      </main>
      <Footer />
      <LiveChatWidget />
    </div>
  );
}
