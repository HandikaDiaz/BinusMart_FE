import { Button } from '@/components/ui/button';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

interface NavbarLogoProps {
    mobileMenuOpen: boolean;
    onToggleMobileMenu: () => void;
}

export default function NavbarLogo({
    mobileMenuOpen,
    onToggleMobileMenu
}: NavbarLogoProps) {
    return (
        <div className="flex items-center gap-4">
            <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={onToggleMobileMenu}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>

            <Link to="/" className="flex items-center gap-2">
                <div className="bg-primary p-2 rounded-lg">
                    <ShoppingBag className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground hidden sm:inline">
                    BinusMart
                </span>
            </Link>
        </div>
    );
};
