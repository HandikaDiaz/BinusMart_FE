import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { OrderStatus, orderStatusConfig, paymentMethodConfig, type Cart } from '@/constants/type';
import { formatCurrency, generateRandomDeliveryDate, generateRandomIsPaid, generateRandomPaidDate, generateRandomPaymentMethod, generateRandomShippingInfo } from '@/lib/utils';
import { Calendar, CreditCard, Eye, MapPin, RefreshCw, Star, Truck } from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import OrderTimeline from './order-timeline';

interface OrderCardProps {
    order: Cart;
}

export default function OrderCard({ order }: OrderCardProps) {
    const enhancedOrder = useMemo(() => {
        const paymentMethod = generateRandomPaymentMethod();
        const isPaid = generateRandomIsPaid();
        const paidAt = generateRandomPaidDate(order.createdAt);
        const deliveredAt = generateRandomDeliveryDate(order.createdAt);
        const shippingInfo = generateRandomShippingInfo();

        return {
            ...order,
            paymentMethod,
            isPaid,
            paidAt: isPaid ? paidAt : undefined,
            deliveredAt: deliveredAt || undefined,
            shippingAddress: shippingInfo,
            shippingPrice: shippingInfo.shippingPrice,
        };
    }, [order]);

    const statusConfig = orderStatusConfig[enhancedOrder.status as OrderStatus];
    const paymentConfig = paymentMethodConfig[enhancedOrder.paymentMethod!];

    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    return (
        <Card>
            <CardHeader className="bg-muted/50">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                        <div className="flex items-center gap-3">
                            <CardTitle className="text-lg">Order #{enhancedOrder.id.slice(-6)}</CardTitle>
                            <Badge variant="outline" className={`${statusConfig.bgColor} ${statusConfig.color}`}>
                                <span className="mr-1">{statusConfig.icon}</span>
                                {statusConfig.label}
                            </Badge>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                <span>Placed on {formatDate(new Date(enhancedOrder.createdAt))}</span>
                            </div>
                            {enhancedOrder.deliveredAt && (
                                <div className="flex items-center gap-1">
                                    <Truck className="h-3 w-3" />
                                    <span>Delivered on {formatDate(new Date(enhancedOrder.deliveredAt))}</span>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-lg font-bold">
                            {formatCurrency(enhancedOrder.variant.price * enhancedOrder.quantity)}
                        </p>
                        <p className="text-sm text-muted-foreground">
                            1 item
                        </p>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="p-0">
                <div className="p-6">
                    <div className="space-y-4">
                        <div key={enhancedOrder.id} className="flex items-center gap-4">
                            <img
                                src={enhancedOrder.product.image[0]?.url}
                                alt={enhancedOrder.product.productName}
                                className="h-16 w-16 rounded-lg object-cover border"
                            />
                            <div className="flex-1 min-w-0">
                                <p className="font-medium truncate">{enhancedOrder.product.productName}</p>
                                <p className="text-sm text-muted-foreground">
                                    Quantity: {enhancedOrder.quantity} × {formatCurrency(enhancedOrder.variant.price)}
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="font-medium">
                                    {formatCurrency(enhancedOrder.variant.price * enhancedOrder.quantity)}
                                </p>
                                <Link
                                    to={`/product/${enhancedOrder.productId}`}
                                    className="text-sm text-primary hover:underline"
                                >
                                    View Product
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                <Separator />

                <div className="grid grid-cols-1 md:grid-cols-3">
                    <div className="p-6">
                        <div className="flex items-center gap-2 mb-3">
                            <CreditCard className="h-4 w-4" />
                            <h4 className="font-semibold">Payment Information</h4>
                        </div>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Method:</span>
                                <span className="font-medium flex items-center gap-1">
                                    <span>{paymentConfig?.icon}</span>
                                    {paymentConfig?.label}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Status:</span>
                                <span className={`font-medium ${enhancedOrder.isPaid ? 'text-green-600' : 'text-yellow-600'}`}>
                                    {enhancedOrder.isPaid ? 'Paid' : 'Pending Payment'}
                                </span>
                            </div>
                            {enhancedOrder.paidAt && (
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Paid on:</span>
                                    <span className="font-medium">{formatDate(new Date(enhancedOrder.paidAt))}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    <Separator className="md:hidden" />

                    <div className="p-6 md:border-l">
                        <div className="flex items-center gap-2 mb-3">
                            <Truck className="h-4 w-4" />
                            <h4 className="font-semibold">Shipping Information</h4>
                        </div>
                        {enhancedOrder.shippingAddress ? (
                            <div className="space-y-2 text-sm">
                                <div className="flex items-start gap-2">
                                    <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                                    <div>
                                        <p className="font-medium">{enhancedOrder.shippingAddress.street}</p>
                                        <p className="text-muted-foreground">
                                            {enhancedOrder.shippingAddress.city}, {enhancedOrder.shippingAddress.state} {enhancedOrder.shippingAddress.zipCode}
                                        </p>
                                        <p className="text-muted-foreground">{enhancedOrder.shippingAddress.country}</p>
                                    </div>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Shipping Cost:</span>
                                    <span className="font-medium">{formatCurrency(enhancedOrder.shippingPrice || 0)}</span>
                                </div>
                            </div>
                        ) : (
                            <p className="text-sm text-muted-foreground">No shipping address provided</p>
                        )}
                    </div>

                    <Separator className="md:hidden" />

                    <div className="p-6 md:border-l">
                        <OrderTimeline order={enhancedOrder} />
                    </div>
                </div>
            </CardContent>

            <CardFooter className="bg-muted/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-sm text-muted-foreground">
                    <p>Need help? <Link to="/contact" className="text-primary hover:underline">Contact Support</Link></p>
                </div>
                <div className="flex flex-wrap gap-2">
                    {enhancedOrder.status === OrderStatus.DELIVERED && (
                        <>
                            <Button variant="outline" size="sm" className="gap-2">
                                <Star className="h-4 w-4" />
                                Rate & Review
                            </Button>
                            <Button variant="outline" size="sm" className="gap-2">
                                <RefreshCw className="h-4 w-4" />
                                Buy Again
                            </Button>
                        </>
                    )}

                    {enhancedOrder.status === OrderStatus.PENDING && (
                        <Button variant="destructive" size="sm">
                            Cancel Order
                        </Button>
                    )}

                    <Button variant="outline" size="sm" className="gap-2 hover:text-blue-600">
                        <Eye className="h-4 w-4" />
                        View Details
                    </Button>

                    {enhancedOrder.status === OrderStatus.SHIPPED && (
                        <Button size="sm" className="gap-2">
                            <Truck className="h-4 w-4" />
                            Track Order
                        </Button>
                    )}
                </div>
            </CardFooter>
        </Card>
    );
};