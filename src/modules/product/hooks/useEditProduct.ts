import api from "@/api/axios";
import type { Variants } from "@/constants/product-type";
import type { Category } from "@/constants/type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Cookies from "js-cookie";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { productSchema, type productType } from "../schema/product-create.schema";

interface UseEditProductProps {
    productId: string;
    onSuccess?: () => void;
}

export default function useEditProduct({ productId, onSuccess }: UseEditProductProps) {
    const queryClient = useQueryClient();
    const [activeTab, setActiveTab] = useState('basic');
    const [tagInput, setTagInput] = useState('');
    const [newSpecKey, setNewSpecKey] = useState('');
    const [shouldFetch, setShouldFetch] = useState(false);

    const [productData, setProductData] = useState<any>(null);
    const [isLoadingProduct, setIsLoadingProduct] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            if (!productId || !shouldFetch) return;

            setIsLoadingProduct(true);
            try {
                const res = await api.get(`/product/${productId}`, {
                    headers: {
                        Authorization: `Bearer ${Cookies.get('token')}`,
                    }
                });
                setProductData(res.data.data);
            } catch (error) {
                console.error('❌ Error fetching product:', error);
                toast.error('Failed to load product data');
            } finally {
                setIsLoadingProduct(false);
            }
        };

        fetchProduct();
    }, [productId, shouldFetch]);

    const {
        reset: resetForm,
        setValue,
        watch,
        getValues,
        formState: { errors, isSubmitting }
    } = useForm<productType>({
        resolver: zodResolver(productSchema),
        defaultValues: {
            productName: '',
            fullDescription: '',
            shortDescription: '',
            images: [{ url: '', isPrimary: false }],
            category: '',
            length: 0,
            width: 0,
            height: 0,
            dimensionUnit: 'CM',
            weight: 0,
            weightUnit: 'KG',
            material: '',
            warrantyPeriod: 0,
            warrantyType: 'MANUFACTURER',
            warrantyDetail: '',
            variants: [],
            specifications: [{ specificationName: '', specificationDetail: '' }],
            metaTitle: '',
            metaDescription: '',
            tag: [],
            isActive: true,
            isFeatured: false,
        },
    });

    const formValues = watch();
    const specifications = formValues.specifications || [];
    const variants = formValues.variants || [];
    const images = formValues.images || [];
    const tags = formValues.tag || [];

    useEffect(() => {
        if (productData && shouldFetch) {
            resetForm({
                productName: productData.productName || '',
                fullDescription: productData.fullDescription || '',
                shortDescription: productData.shortDescription || '',
                images: productData.image?.length > 0
                    ? productData.image.map((img: any) => ({
                        url: img.url || '',
                        isPrimary: img.isPrimary || false
                    }))
                    : [{ url: '', isPrimary: false }],
                category: productData.category || '',
                length: productData.length || 0,
                width: productData.width || 0,
                height: productData.height || 0,
                dimensionUnit: productData.dimensionUnit || 'CM',
                weight: productData.weight || 0,
                weightUnit: productData.weightUnit || 'KG',
                material: productData.material || '',
                warrantyPeriod: productData.warrantyPeriod || 0,
                warrantyType: productData.warrantyType || 'MANUFACTURER',
                warrantyDetail: productData.warrantyDetail || '',
                variants: productData.variants?.length > 0
                    ? productData.variants.map((variant: any) => ({
                        id: variant.id || '',
                        variantName: variant.variantName || '',
                        price: variant.price || 0,
                        stock: variant.stock || 0,
                        SKU: variant.SKU || '',
                        color: variant.color || '',
                        size: variant.size || '',
                        isPrimary: variant.isPrimary || false
                    }))
                    : [],
                specifications: productData.specifications?.length > 0
                    ? productData.specifications.map((spec: any) => ({
                        specificationName: spec.specificationName || '',
                        specificationDetail: spec.specificationDetail || '',
                    }))
                    : [{ specificationName: '', specificationDetail: '' }],
                metaTitle: productData.metaTitle || '',
                metaDescription: productData.metaDescription || '',
                tag: productData.tag || [],
                isActive: productData.isActive ?? true,
                isFeatured: productData.isFeatured ?? false,
            });

            setShouldFetch(false);
        }
    }, [productData, resetForm, shouldFetch]);

    const prepareProductData = useCallback((): productType => {
        const formImages = formValues.images || [];
        const validImages = formImages.filter(i => i.url.trim() !== '');

        const formVariants = formValues.variants || [];
        const validVariants = formVariants.filter(v => v.variantName.trim() !== '');

        const formSpecs = formValues.specifications || [];
        const validSpecs = formSpecs.filter(s => s.specificationName.trim() !== '' && s.specificationDetail.trim() !== '');

        const formTags = formValues.tag || [];
        const validTags = formTags.filter(t => t.trim() !== '');

        return {
            productName: formValues.productName || '',
            fullDescription: formValues.fullDescription || '',
            shortDescription: formValues.shortDescription || '',
            images: validImages,
            category: formValues.category || '',
            length: parseFloat(formValues.length?.toString()) || 0,
            width: parseFloat(formValues.width?.toString()) || 0,
            height: parseFloat(formValues.height?.toString()) || 0,
            dimensionUnit: formValues.dimensionUnit || 'CM',
            weight: parseFloat(formValues.weight?.toString()) || 0,
            weightUnit: formValues.weightUnit || 'KG',
            material: formValues.material || '',
            warrantyPeriod: parseFloat(formValues.warrantyPeriod?.toString()) || 0,
            warrantyType: formValues.warrantyType || 'MANUFACTURER',
            warrantyDetail: formValues.warrantyDetail || '',
            variants: validVariants,
            specifications: validSpecs,
            metaTitle: formValues.metaTitle || '',
            metaDescription: formValues.metaDescription || '',
            tag: validTags,
            isActive: formValues.isActive ?? true,
            isFeatured: formValues.isFeatured ?? false,
        };
    }, [formValues]);

    async function updateProduct(data: productType) {
        const res = await api.put(`/product/update/${productId}`, data, {
            headers: {
                Authorization: `Bearer ${Cookies.get('token')}`,
            }
        });
        return res.data;
    }

    const { mutateAsync: updateProductMutation } = useMutation({
        mutationKey: ["updateProduct", productId],
        mutationFn: updateProduct,
        onMutate: () => {
            setIsUpdating(true);
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["products"] });
            await queryClient.invalidateQueries({ queryKey: ["product"] });
            await queryClient.invalidateQueries({ queryKey: ["myProduct"] });
            toast.success("Product updated successfully!");
            onSuccess?.();
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.message || "Failed to update product");
        },
        onSettled: () => {
            setIsUpdating(false);
        }
    });

    const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setValue(name as keyof productType, value, { shouldDirty: true });
    }, [setValue]);

    const handleCategoryChange = useCallback((value: Category) => {
        setValue('category', value, { shouldDirty: true });
    }, [setValue]);

    const handleAddImage = useCallback(() => {
        const currentImages = getValues('images') || [];
        setValue('images', [
            ...currentImages,
            { url: '', isPrimary: false }
        ], { shouldDirty: true });
    }, [getValues, setValue]);

    const handleRemoveImage = useCallback((index: number) => {
        const currentImages = getValues('images') || [];
        const newImages = currentImages.filter((_, i) => i !== index);
        setValue('images', newImages, { shouldDirty: true });
    }, [getValues, setValue]);

    const handleImageChange = useCallback((
        index: number,
        value: string
    ) => {
        const currentImages = getValues('images') || [];
        const newImages = [...currentImages];
        newImages[index] = {
            url: value,
            isPrimary: newImages[index]?.isPrimary || false
        };
        setValue('images', newImages, { shouldDirty: true });
    }, [getValues, setValue]);

    const handleAddTag = useCallback(() => {
        const currentTags = getValues('tag') || [];
        const trimmedInput = tagInput.trim();

        if (!trimmedInput) return;

        const alreadyExists = currentTags.some(
            tag => tag.toLowerCase() === trimmedInput.toLowerCase()
        );

        if (!alreadyExists) {
            setValue('tag', [...currentTags, trimmedInput], { shouldDirty: true });
            setTagInput('');
        } else {
            toast.error(`Tag "${trimmedInput}" already exists`);
            setTagInput('');
        }
    }, [tagInput, getValues, setValue]);

    const handleRemoveTag = useCallback((tagToRemove: string) => {
        const currentTags = getValues('tag') || [];
        const newTags = currentTags.filter(tag => tag !== tagToRemove);
        setValue('tag', newTags, { shouldDirty: true });
    }, [getValues, setValue]);

    const handleAddVariant = useCallback(() => {
        const currentVariants = getValues('variants') || [];
        setValue('variants', [
            ...currentVariants,
            { variantName: '', price: 0, stock: 0, SKU: '', color: '', size: '', isPrimary: false }
        ], { shouldDirty: true });
    }, [getValues, setValue]);

    const handleRemoveVariant = useCallback((index: number) => {
        const currentVariant = getValues('variants') || [];
        const newVariants = currentVariant.filter((_, i) => i !== index);
        setValue('variants', newVariants, { shouldDirty: true });
    }, [getValues, setValue]);

    const handleVariantChange = useCallback((
        index: number,
        field: keyof Variants,
        value: string | number | boolean
    ) => {
        const currentVariants = getValues('variants') || [];
        const newVariants = [...currentVariants];
        newVariants[index] = {
            ...newVariants[index],
            [field]: value
        };
        setValue('variants', newVariants, { shouldDirty: true });
    }, [getValues, setValue]);

    const handleAddPresetSpecification = useCallback((spec: { specificationName: string; specificationDetail: string }) => {
        const currentSpecs = getValues('specifications') || [];

        const alreadyExists = currentSpecs.some(
            s => s.specificationName.toLowerCase() === spec.specificationName.toLowerCase()
        );

        if (!alreadyExists) {
            setValue('specifications', [
                ...currentSpecs,
                { specificationName: spec.specificationName, specificationDetail: spec.specificationDetail }
            ], { shouldDirty: true });
        } else {
            toast.error(`Specification "${spec.specificationName}" already exists!`);
        }
    }, [getValues, setValue]);

    const handleAddSpecification = useCallback(() => {
        const currentSpecs = getValues('specifications') || [];
        const trimmedKey = newSpecKey.trim();

        if (!trimmedKey) return;

        const alreadyExists = currentSpecs.some(
            spec => spec.specificationName.toLowerCase() === trimmedKey.toLowerCase()
        );

        if (!alreadyExists) {
            setValue('specifications', [
                ...currentSpecs,
                { specificationName: trimmedKey, specificationDetail: '' }
            ], { shouldDirty: true });
            setNewSpecKey('');
        } else {
            toast.error(`Specification "${trimmedKey}" already exists!`);
            setNewSpecKey('');
        }
    }, [newSpecKey, getValues, setValue]);

    const handleRemoveSpecification = useCallback((index: number) => {
        const currentSpecs = getValues('specifications') || [];
        const newSpecs = currentSpecs.filter((_, i) => i !== index);
        setValue('specifications', newSpecs, { shouldDirty: true });
    }, [getValues, setValue]);

    const handleSpecificationChange = useCallback((
        index: number,
        field: 'specificationName' | 'specificationDetail',
        value: string
    ) => {
        const currentSpecs = getValues('specifications') || [];
        const newSpecs = [...currentSpecs];
        newSpecs[index] = {
            ...newSpecs[index],
            [field]: value
        };
        setValue('specifications', newSpecs, { shouldDirty: true });
    }, [getValues, setValue]);

    const handleTagKeyPress = useCallback((e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (e.currentTarget.id === 'tag-input') {
                handleAddTag();
            } else if (e.currentTarget.id === 'spec-input') {
                handleAddSpecification();
            }
        }
    }, [handleAddTag, handleAddSpecification]);

    const validateForm = useCallback(() => {
        if (!formValues.productName?.trim()) {
            toast.error('Product name is required');
            return false;
        }
        if (!formValues.fullDescription?.trim()) {
            toast.error('Description is required');
            return false;
        }
        if (!formValues.category) {
            toast.error('Category is required');
            return false;
        }
        if (!formValues.images?.some(img => img.url.trim() !== '')) {
            toast.error('At least one image is required');
            return false;
        }
        return true;
    }, [formValues]);

    const submitProduct = useCallback(async () => {
        try {
            if (!validateForm()) return false;

            const productData = prepareProductData();
            await updateProductMutation(productData);
            return true;
        } catch (error) {
            console.error('❌ Error updating product:', error);
            return false;
        }
    }, [validateForm, prepareProductData, updateProductMutation]);

    const resetAll = useCallback(() => {
        resetForm();
        setTagInput('');
        setActiveTab('basic');
        setNewSpecKey('');
        setProductData(null);
        setShouldFetch(false);
    }, [resetForm]);

    const initializeForm = useCallback(() => {
        resetAll();
        setShouldFetch(true);
    }, [resetAll]);

    return {
        activeTab,
        images,
        tags,
        tagInput,
        variants,
        specifications,
        newSpecKey,
        isLoading: isSubmitting || isLoadingProduct || isUpdating,
        formValues,
        errors,
        isInitialized: !!productData && !shouldFetch,

        setActiveTab,
        setTagInput,
        setNewSpecKey,

        submitProduct,
        resetForm: resetAll,
        initializeForm,

        handleInputChange,
        handleCategoryChange,
        handleAddImage,
        handleRemoveImage,
        handleImageChange,
        handleAddTag,
        handleRemoveTag,
        handleTagKeyPress,
        handleAddVariant,
        handleRemoveVariant,
        handleVariantChange,
        handleAddSpecification,
        handleAddPresetSpecification,
        handleRemoveSpecification,
        handleSpecificationChange,
    };
}