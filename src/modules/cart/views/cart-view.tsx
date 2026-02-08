import { useCallback, useEffect } from 'react';
import CartHeader from '../components/cart-header';
import CartItemList from '../components/cart-item-list';
import CartSummary from '../components/cart-summary';
import CartEmptyState from '../components/empty-state';
import useCartActions, { useDeleteCart, useUpdateCart } from '../hooks/useActionCart';
import useCarts from '../hooks/useCarts';
import useDebouncedCart from '../hooks/useDebounceCart';
import useOptimisticCartManager from '../hooks/useOptimisticCart';

export default function CartView() {
    const { data: cart, isLoading } = useCarts();

    const optimisticManager = useOptimisticCartManager();
    const debouncedCart = useDebouncedCart();

    const optimisticCart = optimisticManager.applyOptimisticUpdates(cart || []);

    const {
        selectedItems,
        isCheckingOut,
        selectedCount,
        tax,
        subtotal,
        shipping,
        total,
        allSelected,
        handleSelectAll,
        handleSelectItem,
        handleCheckout,
    } = useCartActions({ cart: optimisticCart });

    const { updateQuantityCartMutation } = useUpdateCart();
    const { mutateAsync: deleteCart } = useDeleteCart();

    const handleQuantityChange = useCallback(async (cartId: string, newQuantity: number) => {
        optimisticManager.updateQuantity(cartId, newQuantity);

        try {
            await updateQuantityCartMutation({ cartId, quantity: newQuantity });
        } catch (error: Error | unknown) {
            console.log(error);
            optimisticManager.clearQuantity(cartId);
        }
    }, [optimisticManager, updateQuantityCartMutation]);

    const handleRemoveItem = useCallback(async (cartId: string) => {
        debouncedCart.cancel(cartId);
        optimisticManager.removeItem(cartId);

        try {
            await deleteCart(cartId);
        } catch (error) {
            optimisticManager.rollbackRemove(cartId);
            throw error;
        }
    }, [optimisticManager, debouncedCart, deleteCart]);

    useEffect(() => {
        return () => debouncedCart.cancelAll();
    }, [debouncedCart]);

    if (isLoading) {
        return (
            <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    };

    if (optimisticCart.length === 0) {
        return <CartEmptyState />;
    }

    const onlyPendingCart = optimisticCart.filter(item => item.status === 'PENDING');

    return (
        <div className="space-y-8">
            <CartHeader
                cart={onlyPendingCart}
                selectedCount={selectedCount}
                onCheckout={handleCheckout}
                isCheckingOut={isCheckingOut}
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <CartItemList
                        cart={onlyPendingCart}
                        selectedItems={selectedItems}
                        allSelected={allSelected}
                        onSelectAll={handleSelectAll}
                        onSelectItem={handleSelectItem}
                        onQuantityChange={handleQuantityChange}
                        onRemoveItem={handleRemoveItem}
                        subtotal={subtotal}
                    />
                </div>

                <div className="space-y-6">
                    <CartSummary
                        cart={optimisticCart}
                        subtotal={subtotal}
                        tax={tax}
                        shipping={shipping}
                        total={total}
                        selectedCount={selectedCount}
                        selectedItems={selectedItems}
                        isCheckingOut={isCheckingOut}
                        onCheckout={handleCheckout}
                    />
                </div>
            </div>
        </div>
    );
}