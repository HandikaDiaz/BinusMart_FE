import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { formatCurrency } from '@/lib/utils';
import { Lock, RefreshCw, Truck } from 'lucide-react';
import { usePayment, type CartItemDTO } from '../hooks/usePayment';
import { toast } from 'sonner';
import type { Cart } from '@/constants/type';
import { useState } from 'react';

interface CartSummaryProps {
    cart: Cart[]
    total: number;
    subtotal: number;
    shipping: number;
    tax: number;
    selectedCount: number;
    selectedItems: string[];
    onCheckout?: () => void;
};

export default function CartSummary({
    cart,
    total,
    subtotal,
    shipping,
    tax,
    selectedCount,
    selectedItems,
}: CartSummaryProps) {
    const { handlePay } = usePayment();
    const [processingPayment, setProcessingPayment] = useState(false);

    const handleCheckout = async () => {
        if (selectedCount === 0) {
            toast.error("Please select at least one item to checkout");
            return;
        }

        const selectedCartItems = cart.filter(item =>
            selectedItems.includes(item.id)
        );

        const cartForPayment = selectedCartItems.map(item => ({
            id: item.id,
            name: item.variant.variantName,
            price: item.variant.price,
            quantity: item.quantity,
            variantsId: item.variantsId
        }));

        const calculatedTotal = cartForPayment.reduce((sum, item) =>
            sum + (item.price * item.quantity), 0
        ) + tax + shipping;

        if (Math.abs(total - calculatedTotal) > 100) {
            toast.error("Payment validation error. Please refresh and try again.");
            console.error('Total mismatch:', { total, calculatedTotal });
            return;
        }

        setProcessingPayment(true);

        try {
            const paymentData: CartItemDTO = {
                totalAmount: total,
                cart: cartForPayment
            };

            await handlePay(paymentData);
        } catch (error) {
            console.error('Payment failed:', error);
        } finally {
            setProcessingPayment(false);
        }
    };

    const handleClick = handleCheckout;

    return (
        <Card className="sticky top-28">
            <CardHeader>
                <h3 className="text-lg font-semibold">Order Summary</h3>
            </CardHeader>

            <CardContent className="space-y-4">
                <div className="space-y-3">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Subtotal ({selectedCount} items)</span>
                        <span className="font-medium">{formatCurrency(subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Shipping</span>
                        <span className="font-medium">{formatCurrency(shipping)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Tax (PPN 11%)</span>
                        <span className="font-medium">{formatCurrency(tax)}</span>
                    </div>

                    <Separator />

                    <div className="flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span className="text-primary">{formatCurrency(total)}</span>
                    </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                        <Truck className="h-4 w-4 text-blue-500" />
                        <span className="font-medium">Estimated Delivery</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        2-4 business days • Free shipping
                    </p>
                </div>

                <div className="space-y-2">
                    <p className="text-sm font-medium">Payment Methods</p>
                    <div className="flex gap-2">
                        {['💳', '🏦', '📱', '💵'].map((icon, index) => (
                            <div key={index} className="border rounded-lg p-2 text-sm">
                                {icon}
                            </div>
                        ))}
                    </div>
                </div>
            </CardContent>

            <CardFooter className="flex flex-col gap-3">
                <Button
                    className="w-full h-12 text-lg"
                    onClick={handleClick}
                    disabled={selectedCount === 0 || processingPayment}
                >
                    {processingPayment ? (
                        <>
                            <RefreshCw className="h-5 w-5 animate-spin mr-2" />
                            Processing
                        </>
                    ) : (
                        <>
                            <Lock className="h-5 w-5 mr-2" />
                            Proceed to Checkout
                        </>
                    )}
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                    By completing your purchase, you agree to our Terms of Service
                </p>
            </CardFooter>
        </Card>
    );
};