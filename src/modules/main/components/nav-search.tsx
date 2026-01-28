import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

interface NavSearchProps {
    variant?: 'desktop' | 'mobile';
    placeholder?: string;
    searchQuery: string;
    setSearchQuery: (value: string) => void;
    className?: string;
}

export default function NavSearch({
    variant = 'desktop',
    placeholder = 'Search for products...',
    searchQuery,
    setSearchQuery,
    className = ''
}: NavSearchProps) {
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            console.log(searchQuery);
        }
    };

    return (
        <div className={`relative ${variant === 'mobile' ? 'w-full' : ''} ${className}`}>
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
                type="text"
                placeholder={placeholder}
                value={searchQuery}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                className={`pl-10 ${variant === 'desktop' ? 'w-[300px] lg:w-[400px]' : 'w-full'}`}
            />
        </div>
    );
}