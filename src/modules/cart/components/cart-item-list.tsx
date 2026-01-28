import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import type { Cart } from '@/constants/type';
import CartItemCard from './cart-item-card';

interface CartItemListProps {
    cart: Cart[];
    selectedItems: string[];
    allSelected: boolean;
    onSelectAll: (checked: boolean) => void;
    onSelectItem: (itemId: string, checked: boolean) => void;
    onQuantityChange: (itemId: string, quantity: number) => Promise<void>;
    onRemoveItem: (itemId: string) => void;
    subtotal?: number;
}

export default function CartItemList({
    cart,
    selectedItems,
    allSelected,
    onSelectAll,
    onSelectItem,
    onQuantityChange,
    onRemoveItem,
    subtotal = 0
}: CartItemListProps) {
    return (
        <div className="space-y-4">
            <Card>
                <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <Checkbox
                                id="select-all"
                                checked={allSelected}
                                onCheckedChange={onSelectAll}
                            />
                            <Label htmlFor="select-all" className="text-sm font-medium">
                                Select All ({selectedItems.length} selected)
                            </Label>
                        </div>
                        <div className="text-sm text-muted-foreground">
                            Total for selected: Rp {subtotal.toLocaleString('id-ID')}
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="space-y-4">
                {cart.map((item) => (
                    <CartItemCard
                        key={item.id}
                        item={item}
                        stock={item.variant.stock}
                        isSelected={selectedItems.includes(item.id)}
                        onSelect={onSelectItem}
                        onQuantityChange={onQuantityChange}
                        onRemove={onRemoveItem}
                    />
                ))}
            </div>
        </div>
    );
};