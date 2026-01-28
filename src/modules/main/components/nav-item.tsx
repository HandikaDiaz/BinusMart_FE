import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

interface NavItemProps {
    item: {
        icon: React.ReactNode;
        label: string;
        path: string;
        badge?: number | null;
    };
    isActive: boolean;
    variant: 'desktop' | 'mobile';
    onClick?: () => void;
}

export default function NavItem({
    item,
    isActive,
    variant,
    onClick
}: NavItemProps) {
    const desktopClasses = cn(
        "flex items-center gap-1.5 text-sm font-medium transition-colors",
        isActive
            ? "text-primary"
            : "text-muted-foreground hover:text-primary"
    );

    const mobileClasses = cn(
        "flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium",
        isActive
            ? "bg-primary/10 text-primary"
            : "text-foreground hover:bg-muted"
    );

    return (
        <Link
            to={item.path}
            className={variant === 'desktop' ? desktopClasses : mobileClasses}
            onClick={onClick}
        >
            <div className="flex items-center gap-3 hover:text-blue-600 cursor-pointer transition-colors">
                {item.icon}
                <span>{item.label}</span>
            </div>
        </Link>
    );
};
