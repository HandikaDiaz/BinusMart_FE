import { Progress } from '@/components/ui/progress';
import { OrderStatus, type Cart } from '@/constants/type';
import { Clock } from 'lucide-react';

interface OrderTimelineProps {
    order: Cart;
}

export default function OrderTimeline({
    order
}: OrderTimelineProps) {
    const getStatusSteps = () => {
        const statusOrder = [
            OrderStatus.PENDING,
            OrderStatus.PROCESSING,
            OrderStatus.SHIPPED,
            OrderStatus.DELIVERED,
        ];

        const currentStatusIndex = statusOrder === undefined ? 0 : statusOrder.findIndex(status => status === order.status);

        const isCancelled = order.status === OrderStatus.CANCELLED;

        const steps = [
            {
                status: OrderStatus.PENDING,
                label: 'Order Placed',
                date: order.createdAt,
                completed: true,
                cancelled: false,
            },
            {
                status: OrderStatus.PROCESSING,
                label: 'Processing',
                date: order.paidAt || undefined,
                completed: currentStatusIndex >= 1 || isCancelled,
                cancelled: isCancelled,
            },
            {
                status: OrderStatus.SHIPPED,
                label: 'Shipped',
                date: order.updatedAt || order.deliveredAt || undefined,
                completed: currentStatusIndex >= 2,
                cancelled: isCancelled,
            },
            {
                status: OrderStatus.DELIVERED,
                label: 'Delivered',
                date: order.deliveredAt || undefined,
                completed: currentStatusIndex >= 3,
                cancelled: isCancelled,
            },
        ];

        return steps;
    };

    const steps = getStatusSteps();
    const completedSteps = steps.filter(step => step.completed).length;
    const totalSteps = steps.length;
    const progress = totalSteps > 0 ? (completedSteps / totalSteps) * 100 : 0;

    const formatDate = (date: string) => {
        if (!date) return '';

        try {
            return new Date(date).toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
            });
        } catch (error) {
            console.error('Error formatting date:', error);
            return '';
        }
    };

    const isCancelled = order.status === OrderStatus.CANCELLED;

    return (
        <div>
            <div className="flex items-center gap-2 mb-4">
                <Clock className="h-4 w-4" />
                <h4 className="font-semibold">Order Timeline</h4>
            </div>

            {isCancelled ? (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm font-medium text-red-800">
                        Order Cancelled
                    </p>
                    {order.updatedAt && (
                        <p className="text-xs text-red-600 mt-1">
                            Cancelled on {formatDate(order.updatedAt.toISOString())}
                        </p>
                    )}
                </div>
            ) : (
                <Progress value={progress} className="mb-4" />
            )}

            <div className="space-y-3">
                {steps.map((step, index) => {
                    let stepStyle = '';
                    let stepNumberStyle = '';

                    if (step.cancelled) {
                        stepStyle = 'text-gray-400 line-through';
                        stepNumberStyle = 'bg-gray-200 text-gray-500 border border-gray-300';
                    } else if (step.completed) {
                        stepStyle = 'font-medium';
                        stepNumberStyle = 'bg-primary text-primary-foreground';
                    } else {
                        stepStyle = 'text-muted-foreground';
                        stepNumberStyle = 'bg-muted text-muted-foreground';
                    }

                    return (
                        <div key={step.status} className="flex items-start gap-3">
                            <div
                                className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs ${stepNumberStyle}`}
                            >
                                {step.cancelled ? '✕' : step.completed ? '✓' : index + 1}
                            </div>
                            <div className="flex-1">
                                <p className={`text-sm ${stepStyle}`}>
                                    {step.label}
                                    {step.cancelled && step.status !== OrderStatus.PENDING && " (Cancelled)"}
                                </p>
                                {step.date && !step.cancelled && (
                                    <p className="text-xs text-muted-foreground">
                                        {formatDate(step.date.toString())}
                                    </p>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {order.status === OrderStatus.SHIPPED && !order.deliveredAt && (
                <div className="mt-4 p-2 bg-blue-50 border border-blue-200 rounded text-xs">
                    <p className="text-blue-800 font-medium">Your order is on the way!</p>
                    <p className="text-blue-600 mt-1">
                        Estimated delivery: {order.deliveredAt
                            ? formatDate(order.deliveredAt)
                            : "Within 3-5 business days"}
                    </p>
                </div>
            )}

            {order.status === OrderStatus.DELIVERED && order.deliveredAt && (
                <div className="mt-4 p-2 bg-green-50 border border-green-200 rounded text-xs">
                    <p className="text-green-800 font-medium">Order delivered successfully!</p>
                    <p className="text-green-600 mt-1">
                        Delivered on {formatDate(order.deliveredAt)}
                    </p>
                </div>
            )}
        </div>
    );
};