import { Button } from '@/components/ui/button';
import type { User } from '@/constants/type';
import { Home, LogOutIcon, Package, ShoppingBag, ShoppingCart } from 'lucide-react';
import type AuthModal from './auth-modal';
import NavItem from './nav-item';

interface NavbarMobileMenuProps {
    isOpen: boolean;
    user: User | null;
    onClose: () => void;
    onLogout: () => void;
    AuthModal: typeof AuthModal;
}

export default function NavbarMobileMenu({
    isOpen,
    user,
    onClose,
    onLogout,
    AuthModal
}: NavbarMobileMenuProps) {
    if (!isOpen) return null;

    const navItems = [
        { icon: <Home className="h-4 w-4" />, label: 'Home', path: '/', badge: null },
        { icon: <Package className="h-4 w-4" />, label: 'Products', path: '/products', badge: null },
        { icon: <ShoppingBag className="h-4 w-4" />, label: 'My Orders', path: '/orders', badge: null },
        { icon: <ShoppingCart className="h-4 w-4" />, label: 'Cart', path: '/cart', badge: null },
    ];

    return (
        <div className="lg:hidden border-t bg-background px-4 py-2">
            <div className="space-y-1 py-2">
                {navItems.map((item) => (
                    <NavItem
                        key={item.path}
                        item={item}
                        isActive={location.pathname === item.path}
                        variant="mobile"
                        onClick={onClose}
                    />
                ))}

                {!user ? (
                    <div className="flex gap-2">
                        <AuthModal
                            defaultTab="login"
                            trigger={
                                <Button className="flex-1" size="sm">
                                    Login
                                </Button>
                            }
                        />
                        <AuthModal
                            defaultTab="register"
                            trigger={
                                <Button variant="outline" className="flex-1" size="sm">
                                    Register
                                </Button>
                            }
                        />
                    </div>
                ) : (
                    <div className="">
                        <Button
                            variant="ghost"
                            className="w-full justify-start text-destructive hover:bg-destructive/10"
                            onClick={() => {
                                onLogout();
                                onClose();
                            }}
                        >
                            <LogOutIcon className="h-4 w-4" />
                            Logout
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};
