import api from "@/api/axios";
import { RegisterSchema, type RegisterDTO } from "@/constants/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { useAuth } from "./use-auth";

export function useAuthRegister() {
    const queryClient = useQueryClient();
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<RegisterDTO>({
        resolver: zodResolver(RegisterSchema),
    });

    const navigate = useNavigate();
    const { login } = useAuth();

    async function registerUser(data: RegisterDTO) {
        const res = await api.post('/auth/register', data);
        const { token } = res.data;
        login(token);

        Cookies.set('token', res.data.token);
        toast.success("Register successful!");
        navigate('/');
        return res.data;
    };

    const { mutateAsync: createUserAsync } = useMutation({
        mutationKey: ['createUser'],
        mutationFn: registerUser,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['user'] });
            queryClient.invalidateQueries({ queryKey: ['cart'] });
        }
    });

    async function onsubmit(data: RegisterDTO) {
        try {
            await createUserAsync(data);
            queryClient.invalidateQueries({ queryKey: ['user'] });
        } catch (error) {
            if (error instanceof Error) {
                const serverError = (error as Error)?.message;
                if (serverError) {
                    toast.error("Registration failed. Please try again.");
                } else {
                    toast.error(error.message);
                }
            } else {
                toast.error("An unexpected error occurred. Please try again.");
            }
        }
    };

    const submit = handleSubmit(onsubmit);

    return {
        submit,
        register,
        errors,
        isSubmitting
    };
};