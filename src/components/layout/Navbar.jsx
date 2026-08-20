import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight, LogOut, ExternalLink } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { NAV_LINKS, BRAND, PANEL_URL } from '@/lib/config';
import Logo from '@/components/Logo';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'glass border-b border-border' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <Logo className="w-9 h-9" />
          <span className="font-heading font-bold text-base tracking-tight">{BRAND.name}</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <Link key={l.label} to={l.to}
              className={`px-3.5 py-2 text-sm font-medium transition-colors ${location.pathname === l.to ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          {isAuthenticated && (
            <button onClick={() => logout()} className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          )}
          {!isAuthenticated && (
            <>
              <Link to="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Login</Link>
              <Link to="/register" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Register</Link>
            </>
          )}
          <a href={PANEL_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 border border-border bg-card/50 text-foreground px-4 py-2 text-sm font-semibold rounded-lg hover:border-emerald-500/50 transition-all">
            <ExternalLink className="w-4 h-4" /> Panel
          </a>
          <Link to="/plans" className="group flex items-center gap-1.5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-4 py-2 text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-emerald-500/30 transition-all">
            Get Started <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="lg:hidden flex items-center gap-2">
          {!isAuthenticated && (
            <>
              <Link to="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground">Login</Link>
              <Link to="/register" className="text-sm font-medium bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-3 py-1.5 rounded-lg">Register</Link>
            </>
          )}
          <a href={PANEL_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs font-medium text-foreground px-2.5 py-1.5 rounded-lg border border-border bg-card/50 hover:border-emerald-500/50 transition-all">
            <ExternalLink className="w-3.5 h-3.5" /> Panel
          </a>
          <button className="text-foreground" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden glass border-t border-border animate-fade-in">
          <div className="px-4 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <Link key={l.label} to={l.to} className="py-2.5 text-sm text-muted-foreground hover:text-foreground">{l.label}</Link>
            ))}
            <div className="h-px bg-border my-2" />
            {isAuthenticated ? (
              <button onClick={() => logout()} className="flex items-center gap-2 py-2.5 text-sm text-muted-foreground text-left"><LogOut className="w-4 h-4" /> Logout</button>
            ) : (
              <>
                <Link to="/login" className="py-2.5 text-sm text-muted-foreground">Login</Link>
                <Link to="/register" className="py-2.5 text-sm text-muted-foreground">Register</Link>
              </>
            )}
            <a href={PANEL_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 py-2.5 text-sm text-muted-foreground"><ExternalLink className="w-4 h-4" /> Panel</a>
            <Link to="/plans" className="mt-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-4 py-3 text-sm font-semibold rounded-lg text-center">Get Started</Link>
          </div>
        </div>
      )}
    </header>
  );
}