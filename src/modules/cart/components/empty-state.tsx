import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, ShoppingCart, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CartEmptyState() {
    return (
        <div className="space-y-8 w-full">
            <div className="text-center">
                <h1 className="text-3xl font-bold mb-2">Shopping Cart</h1>
                <p className="text-gray-600">Your cart is waiting to be filled</p>
            </div>

            <Card className="max-w-4xl mx-auto py-10">
                <CardHeader>
                    <CardTitle className="text-center">Your cart is empty</CardTitle>
                    <CardDescription className="text-center">
                        Looks like you haven't added any items to your cart yet.
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-4">
                    <div className="h-24 w-24 rounded-full bg-blue-100 flex items-center justify-center">
                        <ShoppingCart className="h-12 w-12 text-blue-600" />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <Link to="/">
                            <Button className="gap-2">
                                <TrendingUp className="h-4 w-4" />
                                Continue Shopping
                            </Button>
                        </Link>
                        <Link to="/wishlist">
                            <Button variant="outline" className="gap-2 hover:text-pink-600">
                                <Heart className="h-4 w-4 " />
                                View Wishlist
                            </Button>
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};
