import { useAuth } from '@/hooks/use-auth';
import { useState } from 'react';
import AuthModal from './auth-modal';
import NavbarActions from './nav-actions';
import NavbarDesktopNav from './nav-desktop';
import NavbarLogo from './nav-logo';
import NavbarMobileMenu from './nav-mobile';

export default function Navbar() {
    const { user, logout, isLoading } = useAuth();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    if (isLoading) {
        return (
            <header className="sticky top-0 z-50 w-full border-b bg-white/40 backdrop-blur-lg shadow-sm">
                <div className="container mx-auto px-4">
                    <div className="flex h-16 items-center justify-between">
                        <div className="h-10 w-32 bg-gray-200 animate-pulse rounded" />
                        <div className="flex items-center gap-4">
                            <div className="h-9 w-20 bg-gray-200 animate-pulse rounded" />
                            <div className="h-9 w-20 bg-gray-200 animate-pulse rounded" />
                        </div>
                    </div>
                </div>
            </header>
        );
    }

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white/40  backdrop-blur-lg shadow-sm">
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    <NavbarLogo
                        mobileMenuOpen={mobileMenuOpen}
                        onToggleMobileMenu={toggleMobileMenu}
                    />

                    <div className="hidden lg:flex items-center justify-center py-2">
                        <NavbarDesktopNav user={user} />
                    </div>

                    <NavbarActions
                        user={user}
                        onLogout={logout}
                        AuthModal={AuthModal}
                    />
                </div>

            </div>

            <NavbarMobileMenu
                isOpen={mobileMenuOpen}
                user={user}
                onClose={() => setMobileMenuOpen(false)}
                onLogout={logout}
                AuthModal={AuthModal}
            />
        </header>
    );
}