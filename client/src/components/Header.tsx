import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';

interface HeaderProps {
  className?: string;
}

export default function Header({ className = '' }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className={`bg-white border-b border-neutral-200 sticky top-0 z-50 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <div className="grid grid-cols-2 gap-0.5">
                  <div className="w-2 h-2 bg-white rounded-sm"></div>
                  <div className="w-2 h-2 bg-white rounded-sm"></div>
                  <div className="w-2 h-2 bg-white rounded-sm"></div>
                  <div className="w-2 h-2 bg-white rounded-sm"></div>
                </div>
              </div>
            </div>
            <h1 className="ml-3 text-2xl font-semibold text-neutral-800">Memora</h1>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8" role="navigation">
            <a 
              href="#" 
              className="text-primary font-medium px-3 py-2 rounded-md bg-primary/10 tap-target focus-visible" 
              aria-current="page"
              data-testid="nav-my-memora"
            >
              My Memora
            </a>
            <a 
              href="#" 
              className="text-neutral-500 hover:text-neutral-700 px-3 py-2 rounded-md transition-colors tap-target focus-visible"
              data-testid="nav-interviews"
            >
              Interviews
            </a>
            <a 
              href="#" 
              className="text-neutral-500 hover:text-neutral-700 px-3 py-2 rounded-md transition-colors tap-target focus-visible"
              data-testid="nav-stories"
            >
              Stories
            </a>
            <a 
              href="#" 
              className="text-neutral-500 hover:text-neutral-700 px-3 py-2 rounded-md transition-colors tap-target focus-visible"
              data-testid="nav-life-graph"
            >
              Life Graph
            </a>
          </nav>

          <Button
            variant="ghost"
            size="sm"
            className="md:hidden p-2 rounded-md text-neutral-500 hover:text-neutral-700 hover:bg-neutral-100 tap-target focus-visible"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Open menu"
            data-testid="button-mobile-menu"
          >
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </header>
  );
}
