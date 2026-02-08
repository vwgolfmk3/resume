import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import Hero from './components/Sections/Hero';
import Experience from './components/Sections/Experience';
import Skills from './components/Sections/Skills';
import PasswordGate from './components/Auth/PasswordGate';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Check system preference
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <PasswordGate>
      <main className="bg-white dark:bg-gray-950 min-h-screen text-gray-900 dark:text-white transition-colors duration-300">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="fixed top-6 right-6 z-50 p-3 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200 dark:border-gray-700 rounded-full shadow-lg hover:scale-110 transition-transform"
          aria-label="Toggle Theme"
        >
          {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-gray-600" />}
        </button>

        <Hero />
        <Experience />
        <Skills />

        {/* Footer */}
        <footer className="py-8 text-center text-sm text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-gray-900">
          <p>© {new Date().getFullYear()} Brian Wang. Built with React & Tailwind CSS.</p>
        </footer>
      </main>
    </PasswordGate>
  );
}

export default App;
