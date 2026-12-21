import { Route, Routes } from 'react-router-dom';
import Button from './components/Button';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import About from './sections/About';
import Contact from './sections/Contact';
import Education from './sections/Education';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Skills from './sections/Skills';

function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-bg-primary text-text-primary">
      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg-primary px-4 text-center text-text-primary">
      <span className="text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-accent-secondary">
        Error 404
      </span>
      <h1 className="mt-2 font-heading text-4xl sm:text-6xl font-bold">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm sm:text-base text-text-secondary">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="mt-8">
        <Button to="/" variant="primary">
          Back to Home
        </Button>
      </div>
    </main>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
