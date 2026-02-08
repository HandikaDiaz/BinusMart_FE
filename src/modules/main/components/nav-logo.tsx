import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from "../../../assets/android-icon-foreground.png"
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
                    <img src={logo} alt="logo" className="h-20 w-14  text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground hidden sm:inline">
                    BINUSmart
                </span>
            </Link>
        </div>
    );
};
