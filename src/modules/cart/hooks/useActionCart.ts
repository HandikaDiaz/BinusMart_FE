import api from "@/api/axios";
import type { Cart } from "@/constants/type";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Cookies from "js-cookie";
import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";

interface UpdateQuantityData {
    cartId: string;
    quantity: number;
};

interface CartItem {
    id: string;
    quantity: number;
    variant: {
        price: number;
    };
    product: {
        stock: number;
    };
};

interface UseCartActionsProps {
    cart: CartItem[];
};

interface CartItem {
    id: string;
    quantity: number;
    status: string;
    variant: {
        price: number;
    };
    product: {
        stock: number;
    };
};

interface UseCartActionsProps {
    cart: CartItem[];
};

export default function useCartActions({ cart }: UseCartActionsProps) {
    const [selectedItems, setSelectedItems] = useState<string[]>([]);
    const [isCheckingOut, setIsCheckingOut] = useState(false);

    const pendingCartItems = useMemo(() => {
        return cart.filter(item => item.status === 'PENDING');
    }, [cart]);

    const { subtotal, tax, total, shipping, selectedCount } = useMemo(() => {
        if (!pendingCartItems || pendingCartItems.length === 0 || selectedItems.length === 0) {
            return {
                subtotal: 0,
                tax: 0,
                total: 0,
                shipping: 0,
                selectedCount: 0
            };
        }

        const selectedPendingItems = pendingCartItems.filter(item =>
            selectedItems.includes(item.id)
        );

        const subtotal = selectedPendingItems.reduce(
            (sum, item) => sum + (item.variant.price * item.quantity),
            0
        );

        const tax = subtotal * 0.11;
        const shipping = selectedPendingItems.length > 0 ? 20000 : 0;
        const total = subtotal + tax + shipping;

        return {
            subtotal,
            tax,
            total,
            shipping,
            selectedCount: selectedPendingItems.length
        };
    }, [pendingCartItems, selectedItems]);

    const allSelected = useMemo(() => {
        if (!pendingCartItems || pendingCartItems.length === 0) return false;
        return pendingCartItems.length > 0 &&
            selectedItems.length === pendingCartItems.length &&
            pendingCartItems.every(item => selectedItems.includes(item.id));
    }, [pendingCartItems, selectedItems]);

    const handleSelectAll = useCallback((checked: boolean) => {
        if (!pendingCartItems || pendingCartItems.length === 0) return;

        if (checked) {
            const pendingItemIds = pendingCartItems.map(item => item.id);
            setSelectedItems(pendingItemIds);
        } else {
            setSelectedItems([]);
        }
    }, [pendingCartItems]);

    const handleSelectItem = useCallback((itemId: string, checked: boolean) => {
        const isPendingItem = pendingCartItems.some(item => item.id === itemId);

        if (!isPendingItem) {
            toast.error("Cannot select non-pending items");
            return;
        }

        if (checked) {
            setSelectedItems(prev => [...prev, itemId]);
        } else {
            setSelectedItems(prev => prev.filter(id => id !== itemId));
        }
    }, [pendingCartItems]);

    const handleCheckout = useCallback(() => {
        if (selectedItems.length === 0) {
            toast.error("Please select at least one item to checkout");
            return;
        }

        setIsCheckingOut(true);
        toast.success("Processing checkout...");

        setTimeout(() => {
            setIsCheckingOut(false);
            toast.success("Checkout completed successfully!");
        }, 2000);
    }, [selectedItems]);

    return {
        selectedItems,
        isCheckingOut,
        subtotal,
        tax,
        total,
        shipping,
        selectedCount,
        allSelected,
        handleSelectAll,
        handleSelectItem,
        handleCheckout,
        pendingCartItems // Return filtered pending items
    };
};

export function useUpdateCart() {
    const queryClient = useQueryClient();
    const updateQuantityCart = async ({ cartId, quantity }: UpdateQuantityData) => {
        const res = await api.put(`/cart/update-quantity/${cartId}`, { quantity }, {
            headers: { Authorization: `Bearer ${Cookies.get('token')}` }
        });
        return res.data.data;
    };

    const { mutateAsync: updateQuantityCartMutation } = useMutation({
        mutationFn: updateQuantityCart,
        onMutate: async (newData: UpdateQuantityData) => {
            await queryClient.cancelQueries({ queryKey: ['carts'] });

            const previousCarts = queryClient.getQueryData<Cart[]>(['carts']);

            queryClient.setQueryData(['carts'], (old: Cart[] | undefined) =>
                old?.map(item => item.id === newData.cartId
                    ? { ...item, quantity: newData.quantity }
                    : item
                )
            );

            return { previousCarts };
        },
        onError: (error: Error, _, context) => {
            const errorMessage = error.message || "Failed to update quantity";
            toast.error(errorMessage);

            if (context?.previousCarts) {
                queryClient.setQueryData(['carts'], context.previousCarts);
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['carts'] });
        }
    });

    return {
        updateQuantityCartMutation,
    };
};

export function useDeleteCart() {
    const queryClient = useQueryClient();
    const deleteCart = async (cartId: string) => {
        const res = await api.delete(`/cart/remove/${cartId}`, {
            headers: { Authorization: `Bearer ${Cookies.get('token')}` }
        });
        return res.data.data;
    }

    return useMutation({
        mutationFn: deleteCart,
        onMutate: async (cartId: string) => {
            await queryClient.cancelQueries({ queryKey: ['carts'] });

            const previousCarts = queryClient.getQueryData<Cart[]>(['carts']);

            queryClient.setQueryData(['carts'], (old: Cart[] | undefined) =>
                old?.filter(item => item.id !== cartId)
            );

            return { previousCarts, deletedCartId: cartId };
        },
        onSuccess: () => {
            toast.success("Item removed from cart");
        },
        onError: (error: Error, _, context) => {
            const errorMessage = error.message || "Failed to remove item";
            toast.error(errorMessage);

            if (context?.previousCarts) {
                queryClient.setQueryData(['carts'], context.previousCarts);
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['carts'] });
        }
    });
}

export function useCreateCart() {
    const queryClient = useQueryClient();
    const createCart = async (cartData: { quantity: number; productId: string; variantId: string }) => {
        const res = await api.post('/cart/create', cartData, {
            headers: { Authorization: `Bearer ${Cookies.get('token')}` }
        });
        return res.data.data;
    };

    return useMutation({
        mutationFn: createCart,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['carts'] });
            toast.success("Item added to cart");
        },
        onError: (error: Error) => {
            const errorMessage = error.message || "Failed to add item to cart";
            toast.error(errorMessage);
        }
    });
}