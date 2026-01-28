import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import { OrderStatus } from '@/constants/type';

interface EmptyStateProps {
    searchQuery: string;
    statusFilter: OrderStatus | 'ALL';
    setSearchQuery: (value: string) => void;
    setStatusFilter: (value: OrderStatus | 'ALL') => void;
}

export default function EmptyState({
    searchQuery,
    statusFilter,
    setSearchQuery,
    setStatusFilter,
}: EmptyStateProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-center">No orders found</CardTitle>
                <CardDescription className="text-center">
                    {searchQuery || statusFilter !== 'ALL'
                        ? 'Try adjusting your search or filter'
                        : 'You haven\'t placed any orders yet'}
                </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                <div className="h-24 w-24 rounded-full bg-muted flex items-center justify-center">
                    <Package className="h-12 w-12 text-muted-foreground" />
                </div>
                <div className="flex gap-3">
                    {(searchQuery || statusFilter !== 'ALL') && (
                        <Button
                            variant="outline"
                            onClick={() => {
                                setSearchQuery('');
                                setStatusFilter('ALL');
                            }}
                        >
                            Clear Filters
                        </Button>
                    )}
                    <Link to="/">
                        <Button>
                            Start Shopping
                        </Button>
                    </Link>
                </div>
            </CardContent>
        </Card>
    );
};