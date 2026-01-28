import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import type { Cart } from '@/constants/type';
import { formatCurrency } from '@/lib/utils';
import { Heart, Minus, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CartItemCardProps {
    item: Cart;
    isSelected: boolean;
    stock: number;
    onSelect: (itemId: string, checked: boolean) => void;
    onQuantityChange: (itemId: string, quantity: number) => Promise<void>;
    onRemove: (itemId: string) => void;
};

export default function CartItemCard({
    item,
    isSelected,
    stock,
    onSelect,
    onQuantityChange,
    onRemove,
}: CartItemCardProps) {

    const handleQuantityChange = async (newQuantity: number) => {
        if (newQuantity < 1 || newQuantity > stock) return;
        try {
            await onQuantityChange(item.id, newQuantity);
        } catch (error) {
            console.error('Error updating quantity:', error);
        }
    };

    return (
        <Card className="overflow-hidden">
            <CardContent className="p-4">
                <div className="flex gap-4">
                    <div className="flex items-start">
                        <Checkbox
                            checked={isSelected}
                            onCheckedChange={(checked) => onSelect(item.id, checked as boolean)}
                        />
                    </div>

                    <Link to={`/product/${item.product.id}`} className="flex-shrink-0">
                        <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted">
                            <img
                                src={item.product.image[0].url}
                                alt={item.variant.variantName}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </Link>

                    <div className="flex-1 min-w-0">
                        <div className="flex justify-between">
                            <div className="flex-1">
                                <Link to={`/product/${item.product.id}`}>
                                    <h3 className="font-semibold hover:text-primary transition-colors line-clamp-1">
                                        {item.variant.variantName}
                                    </h3>
                                </Link>
                                <div className="flex items-center gap-2 mt-1">
                                    <Badge variant="outline" className="text-xs">
                                        {item.product.category}
                                    </Badge>
                                    {item.variant.stock < 15 && (
                                        <Badge variant="default" className="text-xs">
                                            Only {item.variant.stock} left
                                        </Badge>
                                    )}
                                </div>
                                {item.product.shortDescription && (
                                    <p className="text-muted-foreground text-sm mt-2 line-clamp-2">
                                        {item.product.shortDescription}
                                    </p>
                                )}
                            </div>

                            <div className="text-right ml-4">
                                <p className="font-bold text-lg">
                                    {formatCurrency(item.variant.price * item.quantity)}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    {formatCurrency(item.variant.price)} each
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center justify-between mt-4">
                            <div className="flex items-center gap-4">
                                <div className="flex items-center border rounded-lg relative">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8"
                                        onClick={() => handleQuantityChange(item.quantity - 1)}
                                        disabled={item.quantity <= 1}
                                    >
                                        <Minus className="h-3 w-3" />
                                    </Button>

                                    <span className="w-10 text-center font-medium">
                                        {item.quantity}
                                    </span>

                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8"
                                        onClick={() => handleQuantityChange(item.quantity + 1)}
                                        disabled={item.quantity >= item.variant.stock}
                                    >
                                        <Plus className="h-3 w-3" />
                                    </Button>

                                </div>

                                <div className="text-sm text-muted-foreground">
                                    {item.variant.stock > 0 ? (
                                        <span className="ml-2 text-green-600">In Stock</span>
                                    ) : (
                                        <span className="text-red-600">Out of Stock</span>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="gap-1"
                                    onClick={() => {}}
                                >
                                    <Heart className="h-4 w-4" />
                                    Save
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="gap-1 text-red-500 hover:text-red-600 hover:bg-red-50"
                                    onClick={() => onRemove(item.id)}
                                >
                                    <Trash2 className="h-4 w-4" />
                                    Remove
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};
