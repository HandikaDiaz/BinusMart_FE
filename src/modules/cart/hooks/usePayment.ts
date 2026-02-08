import api from "@/api/axios";
import { toast } from "react-toastify";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

export interface CartItemDTO {
    totalAmount: number;
    cart: {
        id: string;
        name: string;
        price: number;
        quantity: number;
        variantsId: string;
    }[];
};

let snapScriptLoaded = false;

export function usePayment() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const loadSnapScript = (): Promise<void> => {
        return new Promise((resolve, reject) => {
            if (snapScriptLoaded && window.snap) {
                resolve();
                return;
            }

            const existingScript = document.querySelector('script[src*="midtrans"]');
            if (existingScript) {
                snapScriptLoaded = true;
                resolve();
                return;
            }

            const script = document.createElement('script');
            script.src = 'https://app.sandbox.midtrans.com/snap/snap.js';
            script.setAttribute('data-client-key', import.meta.env.MIDTRANS_CLIENT_KEY || '');
            script.async = true;
            script.onload = () => {
                console.log('✅ Snap.js loaded successfully');
                snapScriptLoaded = true;
                resolve();
            };
            script.onerror = (error) => {
                console.error('Failed to load Snap.js:', error);
                reject(new Error('Failed to load payment gateway'));
            };
            document.head.appendChild(script);
        });
    };

    const handlePay = async (data: CartItemDTO) => {
        try {
            console.log(data);

            await loadSnapScript();
            const resPayment = await api.post(`/payment/transaction`, data, {
                headers: {
                    Authorization: `Bearer ${Cookies.get("token")}`
                }
            });

            if (resPayment.data.data.token) {
                window.snap.pay(resPayment.data.data.token, {
                    onSuccess: async function (result: any) {
                        const updatePromises = data.cart.map(item =>
                            api.put(`/cart/update-status/${item.id}`, {
                                status: 'PROCESSING'
                            }, {
                                headers: {
                                    Authorization: `Bearer ${Cookies.get("token")}`
                                }
                            })
                        );
                        const reduceQuantity = data.cart.map(item =>
                            api.put('/payment/reduce-stock', {
                                variantId: item.variantsId,
                                quantity: item.quantity
                            }, {
                                headers: {
                                    Authorization: `Bearer ${Cookies.get("token")}`
                                }
                            })
                        )
                        await Promise.all(updatePromises);
                        await Promise.all(reduceQuantity);
                        queryClient.invalidateQueries({ queryKey: ['carts'] });
                        queryClient.invalidateQueries({ queryKey: ['product'] });
                        queryClient.invalidateQueries({ queryKey: ['products'] });
                        queryClient.invalidateQueries({ queryKey: ['myProduct'] });
                        navigate('/orders');
                        toast.success('Payment successful!');
                    },
                    onPending: function (result: any) {
                        console.log('Payment pending:', result);
                        toast.info('Payment is pending...');
                    },
                    onError: function (result: any) {
                        console.error('Payment error:', result);
                        toast.error('Payment failed!');
                    },
                    onClose: function () {
                        console.log('Payment popup closed');
                        toast.warning('Payment window closed.');
                    }
                });
            }

        } catch (error: any) {
            console.error('Payment error:', error);
            console.error('Error response:', error.response?.data);
            if (error.response?.data?.message) {
                toast.error(`Payment failed: ${error.response.data.message}`);
            } else {
                toast.error(`Error initiating payment: ${error instanceof Error ? error.message : 'An unexpected error occurred.'}`);
            }
        }
    };

    return {
        handlePay
    };
}