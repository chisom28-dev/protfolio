import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export default function Navbar() {
  const location = useLocation();
  const isContact = location.pathname === '/contact';
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const closeMenu = () => setIsOpen(false);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/70 backdrop-blur-xl border-b border-outline-variant/20 transition-colors duration-300">
      <div className="flex justify-between items-center px-6 md:px-8 py-5 md:py-6 max-w-7xl mx-auto">
        <Link to="/" onClick={closeMenu} className="text-xl md:text-2xl font-bold text-primary font-headline tracking-tight">
          Chisomdev
        </Link>
        <div className="hidden md:flex gap-8 items-center">
          <Link
            to="/"
            className={`font-headline font-bold text-lg transition-all duration-300 hover:opacity-80 ${
              !isContact ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Work
          </Link>
          <Link
            to="/contact"
            className="bg-gradient-to-br from-primary to-primary-dim text-on-primary px-6 py-2 rounded-lg font-bold transition-all duration-300 active:scale-95"
          >
            Get in Touch
          </Link>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-surface-variant text-on-surface transition-colors duration-300"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-surface-variant text-on-surface transition-colors duration-300"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button className="text-primary" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-xl border-t border-outline-variant/20 shadow-lg py-4 px-6 flex flex-col gap-4 transition-colors duration-300">
          <Link
            to="/"
            onClick={closeMenu}
            className={`font-headline font-bold text-xl transition-all duration-300 ${
              !isContact ? 'text-primary' : 'text-on-surface-variant'
            }`}
          >
            Work
          </Link>
          <Link
            to="/contact"
            onClick={closeMenu}
            className="bg-gradient-to-br from-primary to-primary-dim text-on-primary px-6 py-3 rounded-lg font-bold transition-all duration-300 active:scale-95 text-center mt-2"
          >
            Get in Touch
          </Link>
        </div>
      )}
    </nav>
  );
}
