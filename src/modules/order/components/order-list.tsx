import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { OrderStatus, type Cart } from '@/constants/type';
import { Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import OrderCard from './order-card';

interface OrdersListProps {
    filteredOrders: Cart[];
    searchQuery: string;
    statusFilter: OrderStatus | 'ALL';
    setSearchQuery: (value: string) => void;
    setStatusFilter: (value: OrderStatus | 'ALL') => void;
}

export const OrdersList: React.FC<OrdersListProps> = ({
    filteredOrders,
    searchQuery,
    statusFilter,
    setSearchQuery,
    setStatusFilter,
}) => {
    if (filteredOrders.length === 0) {
        return (
            <Card>
                <CardContent className="p-8 text-center">
                    <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                        <Package className="h-12 w-12 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">No orders found</h3>
                    <p className="text-gray-500 mb-6">
                        {searchQuery || statusFilter !== 'ALL'
                            ? 'Try adjusting your search or filter'
                            : 'You haven\'t placed any orders yet'}
                    </p>
                    <div className="flex gap-3 justify-center">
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
    }

    return (
        <div className="space-y-4">
            {filteredOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
            ))}
        </div>
    );
};