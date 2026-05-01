import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Menu, X, Code2, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Courses', path: '/courses' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Services', path: '/services' },
  { name: 'Events', path: '/events' },
  { name: 'Contact', path: '/contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/60 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform duration-300">
                <Code2 size={28} />
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase">Code<span className="text-primary">Xtreme</span></span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-6">
            <NavigationMenu>
              <NavigationMenuList>
                {navLinks.map((link) => (
                  <NavigationMenuItem key={link.path}>
                    <Link
                      to={link.path}
                      className={cn(
                        "group relative inline-flex h-10 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-bold uppercase tracking-widest transition-colors hover:text-primary focus:outline-none",
                        location.pathname === link.path ? "text-primary" : "text-muted-foreground"
                      )}
                    >
                      {link.name}
                      {location.pathname === link.path && (
                        <motion.div 
                          layoutId="nav-underline"
                          className="absolute -bottom-1 left-4 right-4 h-0.5 bg-primary"
                        />
                      )}
                    </Link>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
            <div className="flex items-center gap-4 border-l pl-6">
              <Link to="/portal">
                <Button variant="ghost" className="font-bold uppercase tracking-widest text-xs">Portal</Button>
              </Link>
              <Link to="/admissions">
                <Button className="font-bold uppercase tracking-widest text-xs px-6 rounded-full shadow-lg shadow-primary/20">Enroll Now</Button>
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden border-t bg-background/80 backdrop-blur-2xl p-8"
        >
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-2xl font-black uppercase tracking-tighter transition-colors",
                  location.pathname === link.path ? "text-primary" : "text-muted-foreground"
                )}
              >
                {link.name}
              </Link>
            ))}
            <div className="grid grid-cols-1 gap-4 pt-8 border-t border-primary/10">
              <Link to="/portal" onClick={() => setIsOpen(false)}>
                <Button variant="outline" className="w-full h-16 rounded-full font-bold uppercase tracking-widest">Portal</Button>
              </Link>
              <Link to="/admissions" onClick={() => setIsOpen(false)}>
                <Button className="w-full h-16 rounded-full font-bold uppercase tracking-widest shadow-lg shadow-primary/20">Enroll</Button>
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
