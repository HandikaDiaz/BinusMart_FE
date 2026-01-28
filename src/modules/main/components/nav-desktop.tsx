import type { User } from '@/constants/type';
import { Home, Package, ShoppingBag, ShoppingCart } from 'lucide-react';
import NavItem from './nav-item';

interface NavbarDesktopNavProps {
    user: User | null;
};

interface NavItemProps {
    icon: React.ReactNode;
    label: string;
    path: string;
    badge?: number | null;
}

export default function NavbarDesktopNav({ user }: NavbarDesktopNavProps) {
    const navItems: NavItemProps[] = []
    if (user) {
        navItems.push({ icon: <Home className="h-4 w-4" />, label: 'Home', path: '/', badge: null });
        navItems.push({ icon: <Package className="h-4 w-4" />, label: 'My Products', path: '/products', badge: null });
        navItems.push({ icon: <ShoppingBag className="h-4 w-4" />, label: 'My Orders', path: '/orders', badge: null });
        navItems.push({ icon: <ShoppingCart className="h-4 w-4" />, label: 'My Cart', path: '/cart', badge: null });
    }

    return (
        <nav className="flex items-center gap-6">
            {navItems.map((item) => (
                <NavItem
                    key={item.path}
                    item={item}
                    isActive={location.pathname === item.path}
                    variant="desktop"
                />
            ))}
        </nav>
    );
};
