import { useRouter } from './hooks/useRouter';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Packages from './pages/Packages';
import About from './pages/About';
import Contact from './pages/Contact';

export default function App() {
  const { route, navigate } = useRouter();

  const renderPage = () => {
    switch (route) {
      case '/':
        return <Home navigate={navigate} />;
      case '/portfolio':
        return <Portfolio />;
      case '/packages':
        return <Packages navigate={navigate} />;
      case '/about':
        return <About navigate={navigate} />;
      case '/contact':
        return <Contact />;
      default:
        return <Home navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-cream">
      <Navbar navigate={navigate} currentRoute={route} />
      <main>{renderPage()}</main>
      <Footer navigate={navigate} />
    </div>
  );
}
