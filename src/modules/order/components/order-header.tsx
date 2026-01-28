import { Button } from '@/components/ui/button';
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle
} from '@/components/ui/card';
import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function OrdersHeader() {
    return (
        <Card>
            <CardHeader className="pb-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <CardTitle className="text-3xl">My Orders</CardTitle>
                        <CardDescription className="mt-2">
                            Track, return, or buy things again from your orders
                        </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                        <Link to="/">
                            <Button size="sm" className="gap-2">
                                <ShoppingBag className="h-4 w-4" />
                                Continue Shopping
                            </Button>
                        </Link>
                    </div>
                </div>
            </CardHeader>
        </Card>
    );
};