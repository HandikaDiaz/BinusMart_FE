import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Link, useNavigate } from 'react-router-dom';
import type AuthModal from './auth-modal';
import type { User } from '@/constants/type';
import { User as UserIcon } from 'lucide-react';

interface NavbarUserMenuProps {
    user: User | null;
    onLogout: () => void;
    AuthModal: typeof AuthModal;
}

export default function NavbarUserMenu({
    user,
    onLogout,
    AuthModal
}: NavbarUserMenuProps) {
    const navigate = useNavigate();
    const handleLogout = () => {
        onLogout()
        navigate("/")
    }
    if (user) {
        return (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Avatar className="h-8 w-8 cursor-pointer border">
                        <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80" alt="User" />
                        <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 bg-white ">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                        <Link to="/">Profile</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <Link to="/orders">My Orders</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <Link to="/cart">My Carts</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        className="text-destructive hover:text-destructive hover:bg-destructive/10 cursor-pointer"
                        onClick={handleLogout}
                    >
                        Logout
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        );
    }

    return (
        <AuthModal
            trigger={
                <Avatar className="h-8 w-8 cursor-pointer border hover:opacity-80 transition-opacity">
                    <AvatarImage src="" alt="Guest" />
                    <AvatarFallback className="bg-primary/10 text-primary">
                        <UserIcon className="h-4 w-4" />
                    </AvatarFallback>
                </Avatar>
            }
        />
    );
};
