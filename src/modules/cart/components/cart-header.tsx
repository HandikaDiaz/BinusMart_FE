import { Button } from '@/components/ui/button';
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle
} from '@/components/ui/card';
import type { Cart } from '@/constants/type';
import { ArrowLeft, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CartHeaderProps {
    cart: Cart[];
    selectedCount: number;
    onCheckout: () => void;
    isCheckingOut: boolean;
}

export default function CartHeader({
    cart,
    selectedCount,
    onCheckout,
    isCheckingOut,
}: CartHeaderProps) {
    return (
        <Card>
            <CardHeader className="pb-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <CardTitle className="text-3xl">Shopping Cart</CardTitle>
                        <CardDescription className="mt-2">
                            {cart.length} item{cart.length !== 1 ? 's' : ''} in your cart
                            {selectedCount > 0 && ` • ${selectedCount} selected`}
                        </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                        <Link to="/">
                            <Button variant="outline" className="gap-2">
                                <ArrowLeft className="h-4 w-4" />
                                Continue Shopping
                            </Button>
                        </Link>
                        <Button
                            className="gap-2"
                            onClick={onCheckout}
                            disabled={selectedCount === 0 || isCheckingOut}
                        >
                            <Lock className="h-4 w-4" />
                            {isCheckingOut ? 'Processing...' : 'Checkout'}
                        </Button>
                    </div>
                </div>
            </CardHeader>
        </Card>
    );
};