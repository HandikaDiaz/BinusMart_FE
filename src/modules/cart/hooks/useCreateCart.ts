import api from "@/api/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Cookies from "js-cookie";
import { toast } from "sonner";

export interface CartDto {
    quantity: number;
    productId: string;
    variantId: string;
};

export default function useCreateCart() {
    const queryClient = useQueryClient();
    const createCart = async (cartData: CartDto) => {
        const res = await api.post('/cart/create', cartData, {
            headers: {
                Authorization: `Bearer ${Cookies.get('token')}`
            }
        });
        return res.data.data;
    };

    const { mutateAsync: createCartMutation, isPending, isSuccess, error } = useMutation({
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

    return {
        createCartAsync: createCartMutation,
        isCreating: isPending,
        isSuccess: isSuccess,
        error: error
    };
};