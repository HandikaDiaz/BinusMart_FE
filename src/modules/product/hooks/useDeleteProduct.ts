import api from "@/api/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

interface UseDeleteProductProps {
    productId: string
};

export default function useDeleteProduct({ productId }: UseDeleteProductProps) {
    const queryClient = useQueryClient();

    async function deleteProduct() {
        const res = await api.delete(`/product/delete/${productId}`, {
            headers: { Authorization: `Bearer ${Cookies.get('token')}` }
        });
        return res.data.data;
    };

    const { mutateAsync: deleteProductAsync, isPending: isDeleting } = useMutation({
        mutationKey: ['deleteProduct'],
        mutationFn: deleteProduct,
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["products"] });
            await queryClient.invalidateQueries({ queryKey: ["product"] });
            await queryClient.invalidateQueries({ queryKey: ["myProduct"] });
            toast.success('Product deleted successfully!');
        },
        onError: (error) => {
            console.error('Error deleting product:', error);
            toast.error(`Error deleting product: ${error.message || 'Unknown error'}`);
        }
    });

    return {
        isDeleting,
        deleteProductAsync,
    };
};