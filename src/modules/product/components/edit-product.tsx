import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Category } from "@/constants/type";
import { Edit, Package } from "lucide-react";
import React, { useEffect, useState } from "react";
import useEditProduct from "../hooks/useEditProduct";
import ProductFormTabs from "./product-form-tabs";

interface EditProductModalProps {
    productId: string;
    children?: React.ReactNode;
    onSuccess?: () => void;
}

export default function EditProductModal({
    productId,
    children,
    onSuccess
}: EditProductModalProps) {
    const [open, setOpen] = useState(false);

    const {
        activeTab,
        isLoading,
        formValues,
        errors,
        isInitialized,

        setActiveTab,
        resetForm,
        initializeForm,

        images,
        tags,
        tagInput,
        variants,
        specifications,
        newSpecKey,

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
        setTagInput,
        setNewSpecKey,
        submitProduct,
    } = useEditProduct({
        productId,
        onSuccess: () => {
            if (onSuccess) onSuccess();
            setOpen(false);
        }
    });

    const categories = Object.values(Category);

    useEffect(() => {
        if (open && productId) {
            initializeForm();
        }
    }, [open, productId, initializeForm]);

    const handleEditProduct = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!isFormValid()) {
            console.log('Form tidak valid');
            return;
        }

        try {
            await submitProduct();
        } catch (error) {
            console.error('❌ Error updating product:', error);
        }
    };

    const handleOpenChange = (isOpen: boolean) => {
        if (!isOpen) {
            resetForm();
        }
        setOpen(isOpen);
    };

    const isFormValid = () => {
        return (
            formValues.productName?.trim() &&
            formValues.fullDescription?.trim() &&
            formValues.category &&
            formValues.images?.some(img => img.url.trim() !== '')
        );
    };

    const displayErrors = () => {
        if (errors && Object.keys(errors).length > 0) {
            return (
                <div className="mb-4 p-3 bg-destructive/10 border border-destructive rounded-md">
                    <h4 className="font-medium text-destructive mb-2">
                        Please fix the following errors:
                    </h4>
                    <ul className="text-sm space-y-1">
                        {Object.entries(errors).map(([field]) => (
                            <li key={field} className="flex items-center gap-2">
                                <span className="text-destructive">•</span>
                            </li>
                        ))}
                    </ul>
                </div>
            );
        }
        return null;
    };

    if (open && !isInitialized) {
        return (
            <Dialog open={open} onOpenChange={handleOpenChange}>
                <DialogContent className="bg-white/85 backdrop-opacity-80 backdrop-blur sm:max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle className="text-2xl flex items-center gap-2">
                            <Package className="h-6 w-6" />
                            Edit Product
                        </DialogTitle>
                        <DialogDescription>
                            Loading product data...
                        </DialogDescription>
                    </DialogHeader>
                    <div className="flex items-center justify-center py-12">
                        <div className="text-center">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                            <p className="text-muted-foreground">Loading product details...</p>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        );
    }

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            {children ? (
                <div onClick={() => setOpen(true)} className="cursor-pointer">
                    {children}
                </div>
            ) : (
                <Button className="hover:text-blue-600" variant="default" size="sm" onClick={() => setOpen(true)}>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                </Button>
            )}

            <DialogContent className="bg-white/85 backdrop-opacity-80 backdrop-blur sm:max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-2xl flex items-center gap-2">
                        <Package className="h-6 w-6" />
                        Edit Product
                    </DialogTitle>
                    <DialogDescription>
                        Update product information. Changes will be saved when you click "Update Product".
                    </DialogDescription>
                </DialogHeader>

                {displayErrors()}

                <form onSubmit={handleEditProduct}>
                    <ProductFormTabs
                        activeTab={activeTab}
                        onTabChange={setActiveTab}
                        formData={formValues}
                        images={images}
                        categories={categories}
                        onInputChange={handleInputChange}
                        onCategoryChange={handleCategoryChange}
                        onAddImage={handleAddImage}
                        onRemoveImage={handleRemoveImage}
                        onImageChange={handleImageChange}
                        variants={variants}
                        onAddVariant={handleAddVariant}
                        onRemoveVariant={handleRemoveVariant}
                        onVariantChange={handleVariantChange}
                        specifications={specifications}
                        newSpecKey={newSpecKey}
                        tags={tags}
                        tagInput={tagInput}
                        onAddSpecification={handleAddSpecification}
                        onAddPresetSpecification={handleAddPresetSpecification}
                        onRemoveSpecification={handleRemoveSpecification}
                        onSpecificationChange={handleSpecificationChange}
                        onAddTag={handleAddTag}
                        onRemoveTag={handleRemoveTag}
                        onTagKeyPress={handleTagKeyPress}
                        onTagInputChange={setTagInput}
                        onNewSpecKeyChange={setNewSpecKey}
                    />

                    <DialogFooter className="flex flex-col sm:flex-row gap-3 pt-6 border-t">
                        <div className="flex gap-3">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setOpen(false)}
                                disabled={isLoading}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                className="min-w-[120px]"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <div className="flex items-center space-x-2">
                                        <div className="animate-spin h-5 w-5 border-2 border-black border-t-transparent rounded-full"></div>
                                        <div className="flex items-center">
                                            <span>Updating</span>
                                            <div className="flex ml-1 space-x-1">
                                                <span className="animate-bounce">.</span>
                                                <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>.</span>
                                                <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>.</span>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <Edit className="h-4 w-4 mr-2" />
                                        Update Product
                                    </>
                                )}
                            </Button>
                        </div>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}