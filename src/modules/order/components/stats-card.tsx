import { Card, CardContent } from '@/components/ui/card';
import { OrderStatus, type Cart } from '@/constants/type';
import { formatCurrency } from '@/lib/utils';
import { CheckCircle, Clock, CreditCard, Package } from 'lucide-react';

interface StatsCardsProps {
    orders: Cart[] | undefined;
}

export const StatsCards: React.FC<StatsCardsProps> = ({ orders }) => {
    const stats = {
        total: orders?.length || 0,
        delivered: orders?.filter(o => o.status === OrderStatus.DELIVERED).length || 0,
        pending: orders?.filter(o => o.status === OrderStatus.PENDING).length || 0,
        totalSpent: orders?.reduce((sum, order) => sum + order.variant.price * order.quantity, 0) || 0,
    };

    return (
        <div className="grid grid-cols-2 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            <Card className="h-full shadow-sm hover:shadow-md transition-shadow duration-200">
                <CardContent className="p-4 sm:p-5 md:p-6">
                    <div className="flex items-start gap-3 sm:gap-4">
                        <div className="space-y-1 sm:space-y-2 flex-1 min-w-0">
                            <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                                Total Orders
                            </p>
                            <p className="text-xl sm:text-2xl md:text-3xl font-bold">
                                {stats.total}
                            </p>
                            <p className="text-xs text-gray-400 dark:text-gray-500">
                                All time orders
                            </p>
                        </div>
                        <div className="h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                            <Package className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card className="h-full shadow-sm hover:shadow-md transition-shadow duration-200">
                <CardContent className="p-4 sm:p-5 md:p-6">
                    <div className="flex items-start gap-3 sm:gap-4">
                        <div className="space-y-1 sm:space-y-2 flex-1 min-w-0">
                            <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                                Delivered
                            </p>
                            <p className="text-xl sm:text-2xl md:text-3xl font-bold text-green-700 dark:text-green-400">
                                {stats.delivered}
                            </p>
                            <div className="flex items-center">
                                <span className="text-xs text-gray-400 dark:text-gray-500">
                                    {stats.total > 0 
                                        ? `${Math.round((stats.delivered / stats.total) * 100)}% success rate`
                                        : 'No orders yet'
                                    }
                                </span>
                            </div>
                        </div>
                        <div className="h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center shrink-0">
                            <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 dark:text-green-400" />
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card className="h-full shadow-sm hover:shadow-md transition-shadow duration-200">
                <CardContent className="p-4 sm:p-5 md:p-6">
                    <div className="flex items-start gap-3 sm:gap-4">
                        <div className="space-y-1 sm:space-y-2 flex-1 min-w-0">
                            <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                                Pending
                            </p>
                            <p className="text-xl sm:text-2xl md:text-3xl font-bold text-yellow-600 dark:text-yellow-400">
                                {stats.pending}
                            </p>
                            <div className="flex items-center">
                                <span className="text-xs text-gray-400 dark:text-gray-500">
                                    {stats.total > 0 
                                        ? `${Math.round((stats.pending / stats.total) * 100)}% of orders`
                                        : 'No orders yet'
                                    }
                                </span>
                            </div>
                        </div>
                        <div className="h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12 rounded-full bg-yellow-100 dark:bg-yellow-900/20 flex items-center justify-center shrink-0">
                            <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-600 dark:text-yellow-400" />
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card className="h-full shadow-sm hover:shadow-md transition-shadow duration-200">
                <CardContent className="p-4 sm:p-5 md:p-6">
                    <div className="flex items-start gap-3 sm:gap-4">
                        <div className="space-y-1 sm:space-y-2 flex-1 min-w-0">
                            <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                                Total Spent
                            </p>
                            <p className="text-xs sm:text-xl md:text-2xl font-bold text-purple-700 dark:text-purple-400 break-words">
                                {formatCurrency(stats?.totalSpent)}
                            </p>
                            <p className="text-xs text-gray-400 dark:text-gray-500 break-words">
                                {stats.total > 0 
                                    ? `Avg: ${formatCurrency(stats.totalSpent / stats.total)} per order`
                                    : 'No spending data'
                                }
                            </p>
                        </div>
                        <div className="h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12 rounded-full bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center shrink-0">
                            <CreditCard className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600 dark:text-purple-400" />
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};