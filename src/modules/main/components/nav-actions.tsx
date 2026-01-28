import { Button } from '@/components/ui/button';
import type { User } from '@/constants/type';
import type AuthModal from './auth-modal';
import NavbarUserMenu from './nav-user-menu';

interface NavbarActionsProps {
    user: User | null;
    onLogout: () => void;
    AuthModal: typeof AuthModal;
};

export default function NavbarActions({
    user,
    onLogout,
    AuthModal
}: NavbarActionsProps) {
    return (
        <div className="flex items-center gap-2">
            {user ? (
                <NavbarUserMenu
                    user={user}
                    onLogout={onLogout}
                    AuthModal={AuthModal}
                />
            ) : (
                <div className="flex items-center gap-2 ml-4">
                    <AuthModal
                        defaultTab="login"
                        trigger={
                            <Button size="sm" variant="ghost" className="w-[70px] border border-gray-500 hover:bg-gray-400 hover:text-white">
                                Login
                            </Button>
                        }
                    />
                    <AuthModal
                        defaultTab="register"
                        trigger={
                            <Button size="sm" variant="ghost" className="w-[70px] bg-blue-600 text-white hover:text-black hover:bg-blue-400">
                                Register
                            </Button>
                        }
                    />
                </div>
            )}
        </div>
    );
};
