import api from "@/api/axios";
import { LoginSchema, type LoginDTO } from "@/constants/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Cookies from "js-cookie";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "./use-auth";

export function useAuthLogin() {
    const queryClient = useQueryClient();
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginDTO>({
        resolver: zodResolver(LoginSchema),
    });

    const navigate = useNavigate();
    const { login } = useAuth();

    async function loginUser(data: LoginDTO) {
        const res = await api.post('/auth/login', data);
        const { token } = res.data;
        login(token);

        Cookies.set('token', res.data.token);
        toast.success("Login successful!");
        navigate('/');
        return res.data;
    };

    const { mutateAsync: createUserAsync } = useMutation({
        mutationKey: ['loginUser'],
        mutationFn: loginUser,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['user'] });
            queryClient.invalidateQueries({ queryKey: ['cart'] });
        }
    });

    async function onsubmit(data: LoginDTO) {
        try {
            await createUserAsync(data);
            queryClient.invalidateQueries({ queryKey: ['user'] });
        } catch (error) {
            if (error instanceof Error) {
                const serverError = (error as Error)?.message;
                if (serverError) {
                    toast.error("User not found. Please check your credentials.");
                } else {
                    toast.error(error.message);
                }
            } else {
                toast.error("An unexpected error occurred. Please try again.");
            }
        }
    }

    const submit = handleSubmit(onsubmit);

    return {
        submit,
        register,
        errors,
        isSubmitting
    };
};