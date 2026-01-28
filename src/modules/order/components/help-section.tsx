import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Truck, RefreshCw, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HelpSection() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Need Help with Your Orders?</CardTitle>
                <CardDescription>
                    We're here to help you with any questions about your orders
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-3">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <Truck className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h4 className="font-semibold">Track Your Order</h4>
                            <p className="text-sm text-muted-foreground mt-1">
                                Use the track button next to shipped orders to see real-time delivery updates.
                            </p>
                        </div>
                        <Link to="/tracking">
                            <Button variant="outline" size="sm">Learn More</Button>
                        </Link>
                    </div>

                    <div className="space-y-3">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <RefreshCw className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h4 className="font-semibold">Return or Exchange</h4>
                            <p className="text-sm text-muted-foreground mt-1">
                                Most items can be returned within 30 days of delivery.
                            </p>
                        </div>
                        <Link to="/returns">
                            <Button variant="outline" size="sm">Start a Return</Button>
                        </Link>
                    </div>

                    <div className="space-y-3">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <MessageSquare className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h4 className="font-semibold">Contact Seller</h4>
                            <p className="text-sm text-muted-foreground mt-1">
                                Have questions about your order? Contact the seller directly.
                            </p>
                        </div>
                        <Link to="/contact">
                            <Button variant="outline" size="sm">Contact Support</Button>
                        </Link>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};