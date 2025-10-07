'use client';

import Link from 'next/link';
import { GoldenSwanLogo } from '@/components/icons';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Facebook, Twitter, Linkedin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const navLinks = [
    { href: '/features', label: 'Features' },
    { href: '/solutions', label: 'Solutions' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/resources', label: 'Resources' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
];

export default function Footer() {
    const { toast } = useToast();

    const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const email = e.currentTarget.email.value;
        if (email) {
            toast({
                title: 'Subscribed!',
                description: 'Thanks for signing up for our newsletter.',
            });
            e.currentTarget.reset();
        }
    };


  return (
    <footer className="bg-card text-card-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <GoldenSwanLogo className="h-8 w-8 text-primary" />
              <span className="font-bold text-lg font-headline">Golden Swan HMS</span>
            </Link>
            <p className="text-sm text-muted-foreground">One integrated HMS. Six modules. Zero chaos.</p>
            <div className="flex space-x-4">
                <Link href="#" className="text-muted-foreground hover:text-foreground"><Facebook size={20} /></Link>
                <Link href="#" className="text-muted-foreground hover:text-foreground"><Twitter size={20} /></Link>
                <Link href="#" className="text-muted-foreground hover:text-foreground"><Linkedin size={20} /></Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-2">
            <div>
              <h3 className="font-semibold tracking-wider uppercase text-sm mb-4">Product</h3>
              <ul className="space-y-2">
                {navLinks.map(link => (
                    <li key={link.href}>
                        <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                        {link.label}
                        </Link>
                    </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold tracking-wider uppercase text-sm mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-semibold tracking-wider uppercase text-sm">Stay Updated</h3>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <Input type="email" name="email" placeholder="Enter your email" required className="bg-background"/>
              <Button type="submit" variant="secondary">Subscribe</Button>
            </form>
            <p className="text-xs text-muted-foreground">Get the latest news, articles, and resources, sent to your inbox weekly.</p>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t">
          <p className="text-center text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Golden Swan HMS. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
