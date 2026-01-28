import api from "@/api/axios";
import type { Variants } from "@/constants/product-type";
import type { Category } from "@/constants/type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Cookies from "js-cookie";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { productSchema, type productType } from "../schema/product-create.schema";

export default function useCreateProduct() {
    const queryClient = useQueryClient();
    const [activeTab, setActiveTab] = useState('basic');
    const [tagInput, setTagInput] = useState('');
    const [newSpecKey, setNewSpecKey] = useState('');

    const {
        reset: resetForm,
        setValue,
        watch,
        formState: { errors, isSubmitting }
    } = useForm<productType>({
        resolver: zodResolver(productSchema),
        defaultValues: {
            productName: '',
            fullDescription: '',
            shortDescription: '',
            images: [
                { url: '', isPrimary: false },
            ],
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
            specifications: [
                { specificationName: 'Brand', specificationDetail: '' },
                { specificationName: 'Model', specificationDetail: '' }
            ],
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

    const prepareProductData = useCallback((): productType => {
        const formImages = formValues.images || [];
        const validImages = formImages.filter(i => i.url.trim() !== '');

        const formVariants = formValues.variants || [];
        const validVariants = formVariants.filter(v => v.variantName.trim() !== '');

        const formSpecs = formValues.specifications || [];
        const validSpecs = formSpecs.filter(s => s.specificationName.trim() !== '' && s.specificationDetail.trim() !== '');

        const formTags = formValues.tag || [];
        const validTags = formTags.filter(t => t.trim() !== '');

        const {
            productName,
            fullDescription,
            shortDescription,
            category,
            length,
            width,
            height,
            dimensionUnit,
            weight,
            weightUnit,
            material,
            warrantyPeriod,
            warrantyType,
            warrantyDetail,
            metaTitle,
            metaDescription,
            isActive,
            isFeatured
        } = formValues;

        return {
            productName,
            fullDescription,
            shortDescription,
            images: validImages.map(i => ({
                url: i.url,
                isPrimary: i.isPrimary
            })),
            category,
            length: parseFloat(length?.toString()) || 0,
            width: parseFloat(width?.toString()) || 0,
            height: parseFloat(height?.toString()) || 0,
            dimensionUnit,
            weight: parseFloat(weight?.toString()) || 0,
            weightUnit,
            material,
            warrantyPeriod: parseFloat(warrantyPeriod?.toString()) || 0,
            warrantyType,
            warrantyDetail,
            variants: validVariants.map(v => ({
                variantName: v.variantName,
                price: parseFloat(v.price?.toString()) || 0,
                stock: parseFloat(v.stock?.toString()) || 0,
                SKU: v.SKU,
                color: v.color,
                size: v.size,
                isPrimary: v.isPrimary
            })),
            specifications: validSpecs.map(s => ({
                specificationName: s.specificationName,
                specificationDetail: s.specificationDetail,
            })),
            metaTitle,
            metaDescription,
            tag: validTags,
            isActive,
            isFeatured,
        };
    }, [formValues]);


    async function createProduct(data: productType) {
        const res = await api.post("/product/create", data, {
            headers: {
                Authorization: `Bearer ${Cookies.get('token')}`,
            }
        });
        return res.data;
    };

    const { mutateAsync: createProductMutation } = useMutation({
        mutationKey: ["createProduct"],
        mutationFn: createProduct,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["products"] });
            queryClient.invalidateQueries({ queryKey: ["product"] });
            toast.success("Product created successfully!");
        },
    });

    const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setValue(name as keyof productType, value);
    }, [setValue]);

    const handleCategoryChange = useCallback((value: Category) => {
        setValue('category', value);
    }, [setValue]);

    const handleAddImage = useCallback(() => {
        const currentImages = formValues.images || [];
        setValue('images',
            [...currentImages,
            { url: '', isPrimary: false }
            ]);
    }, [formValues.images, setValue]);

    const handleRemoveImage = useCallback((index: number) => {
        const currentImages = formValues.images || [];
        const newImages = currentImages.filter((_, i) => i !== index);
        setValue('images', newImages);
    }, [formValues.images, setValue]);

    const handleImageChange = useCallback((
        index: number,
        value: string
    ) => {
        const currentImages = formValues.images || [];
        const newImages = [...currentImages];
        if (index === 0) {
            newImages[index] = {
                url: value,
                isPrimary: true
            };
        } else {
            newImages[index] = {
                url: value,
                isPrimary: false
            };
        }
        setValue('images', newImages);
    }, [formValues.images, setValue]);

    const handleAddTag = useCallback(() => {
        const currentTags = formValues.tag || [];
        const trimmedInput = tagInput.trim();

        if (!trimmedInput) return;

        const alreadyExists = currentTags.some(
            tag => tag.toLowerCase() === trimmedInput.toLowerCase()
        );

        if (!alreadyExists) {
            setValue('tag', [...currentTags, trimmedInput]);
            setTagInput('');
        } else {
            toast.error(`Tag "${trimmedInput}" already exists`);
            setTagInput('');
        }
    }, [tagInput, formValues.tag, setValue]);

    const handleRemoveTag = useCallback((tagToRemove: string) => {
        const currentTags = formValues.tag || [];
        const newTags = currentTags.filter(tag => tag !== tagToRemove);
        setValue('tag', newTags);
    }, [formValues.tag, setValue]);

    const handleAddVariant = useCallback(() => {
        const currentVariants = formValues.variants || [];
        setValue('variants', [
            ...currentVariants,
            { variantName: '', price: 0, stock: 0, SKU: '', color: '', size: '', isPrimary: false }
        ]);
    }, [formValues.variants, setValue]);

    const handleRemoveVariant = useCallback((index: number) => {
        const currentVariant = formValues.variants || [];
        const newVariants = currentVariant.filter((_, i) => i !== index);
        setValue('variants', newVariants);
    }, [formValues.variants, setValue]);

    const handleVariantChange = useCallback((
        index: number,
        field: keyof Variants,
        value: string | number
    ) => {
        const currentVariants = formValues.variants || [];
        const newVariants = [...currentVariants];
        newVariants[index] = {
            ...newVariants[index],
            [field]: value
        };
        setValue('variants', newVariants, { shouldDirty: true });
    }, [formValues.variants, setValue]);

    const handleAddPresetSpecification = useCallback((spec: { specificationName: string; specificationDetail: string }) => {
        const currentSpecs = formValues.specifications || [];

        const alreadyExists = currentSpecs.some(
            s => s.specificationName.toLowerCase() === spec.specificationName.toLowerCase()
        );

        if (!alreadyExists) {
            setValue('specifications', [
                ...currentSpecs,
                { specificationName: spec.specificationName, specificationDetail: spec.specificationDetail }
            ]);
        } else {
            toast.error(`Specification "${spec.specificationName}" already exists!`);
        }
    }, [formValues.specifications, setValue]);

    const handleAddSpecification = useCallback(() => {
        const currentSpecs = formValues.specifications || [];
        const trimmedKey = newSpecKey.trim();

        if (!trimmedKey) return;

        const alreadyExists = currentSpecs.some(
            spec => spec.specificationName.toLowerCase() === trimmedKey.toLowerCase()
        );

        if (!alreadyExists) {
            setValue('specifications', [
                ...currentSpecs,
                { specificationName: trimmedKey, specificationDetail: '' }
            ]);
            setNewSpecKey('');
        } else {
            toast.error(`Specification "${trimmedKey}" already exists!`);
            setNewSpecKey('');
        }
    }, [newSpecKey, formValues.specifications, setValue]);

    const handleRemoveSpecification = useCallback((index: number) => {
        const currentSpecs = formValues.specifications || [];
        const newSpecs = currentSpecs.filter((_, i) => i !== index);
        setValue('specifications', newSpecs);
    }, [setValue, formValues.specifications]);

    const handleSpecificationChange = useCallback((
        index: number,
        field: 'specificationName' | 'specificationDetail',
        value: string
    ) => {
        const currentSpecs = formValues.specifications || [];
        const newSpecs = [...currentSpecs];
        newSpecs[index] = {
            ...newSpecs[index],
            [field]: value
        };
        setValue('specifications', newSpecs, { shouldDirty: true });
    }, [setValue, formValues.specifications]);

    const handleTagKeyPress = useCallback((e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAddTag();
            handleAddSpecification();
        }
    }, [handleAddTag, handleAddSpecification]);

    const validateForm = useCallback(() => {
        const errors = [];

        if (!formValues.productName?.trim()) toast.error('Product name is required');
        if (!formValues.fullDescription?.trim()) errors.push('Description is required');
        if (!formValues.category) errors.push('Category is required');

        if (errors.length > 0) {
            errors.forEach(error => toast.error(error));
            return false;
        }

        return true;
    }, [formValues]);

    const submitProduct = useCallback(async (onSuccess?: () => void) => {
        try {
            if (!validateForm()) return false;

            const productData = prepareProductData();
            await createProductMutation(productData);
            onSuccess?.();
            return true;
        } catch (error) {
            console.error('❌ Error creating product:', error);
            return false;
        }
    }, [validateForm, prepareProductData, createProductMutation]);


    const resetAll = useCallback(() => {
        resetForm();
        setTagInput('');
        setActiveTab('basic');
        setNewSpecKey('');
    }, [resetForm]);

    return {
        activeTab,
        images,
        tags,
        tagInput,
        variants,
        specifications,
        newSpecKey,
        isLoading: isSubmitting,
        formValues,
        errors,

        setActiveTab,
        setTagInput,
        setNewSpecKey,

        submitProduct,
        resetForm: resetAll,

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
};