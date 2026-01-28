import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { type Cart } from '@/constants/type';
import { formatCurrency } from '@/lib/utils';

interface OrderSummaryProps {
    filteredOrders: Cart[];
}

export default function OrderSummary({
    filteredOrders
}: OrderSummaryProps) {
    const totalOrders = filteredOrders.length;
    const totalItems = filteredOrders.reduce((sum) => sum + filteredOrders.length, 0);
    const totalAmount = filteredOrders.reduce((sum, order) => sum + order.variant.price * order.quantity, 0);
    const averageOrderValue = totalOrders > 0 ? totalAmount / totalOrders : 0;

    return (
        <Card>
            <CardHeader>
                <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                        <p className="text-sm font-medium text-muted-foreground">Total Orders</p>
                        <div className="flex items-center gap-2">
                            <p className="text-2xl font-bold">{totalOrders}</p>
                            <Badge variant="outline" className="h-5 px-1.5">
                                {filteredOrders.length}
                            </Badge>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <p className="text-sm font-medium text-muted-foreground">Total Items</p>
                        <p className="text-2xl font-bold">{totalItems}</p>
                    </div>
                    <div className="space-y-2">
                        <p className="text-sm font-medium text-muted-foreground">Total Amount</p>
                        <p className="text-2xl font-bold">{formatCurrency(totalAmount)}</p>
                    </div>
                    <div className="space-y-2">
                        <p className="text-sm font-medium text-muted-foreground">Average Order</p>
                        <p className="text-2xl font-bold">{formatCurrency(averageOrderValue)}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};