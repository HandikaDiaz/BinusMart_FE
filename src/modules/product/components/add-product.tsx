"use client";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Category } from '@/constants/type';
import { Package, Plus } from 'lucide-react';
import React, { useState } from 'react';
import useCreateProduct from '../hooks/useCreateProduct';
import ProductFormTabs from './product-form-tabs';

export default function CreateProductModal() {
    const [open, setOpen] = useState(false);
    const {
        activeTab,
        isLoading,
        formValues,
        setActiveTab,
        resetForm,

        images,
        tags,
        tagInput,
        variants,
        specifications,
        newSpecKey,
        errors,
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
        submitProduct
    } = useCreateProduct();

    const categories = Object.values(Category);

    const handleCreateProduct = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!isFormValid()) {
            console.log('Form tidak valid');
            return;
        }

        try {
            await submitProduct(() => {
                setOpen(false);
            });
        } catch (error) {
            console.error('❌ Error:', error);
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
            formValues.productName &&
            formValues.fullDescription &&
            formValues.category &&
            formValues.images?.some(img => img.url !== '') &&
            formValues.variants?.some(variant => variant.price > 0 && variant.stock > 0 && variant.SKU !== '') 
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
                        {Object.entries(errors).map(([field, error]) => (
                            <li key={field} className="flex items-center gap-2">
                                <span className="text-destructive">•</span>
                                <span>{error?.message?.toString() || `Error in ${field}`}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            );
        }
        return null;
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Product
                </Button>
            </DialogTrigger>
            <DialogContent className="bg-white/85 backdrop-opacity-80 backdrop-blur sm:max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-2xl flex items-center gap-2">
                        <Package className="h-6 w-6" />
                        Create New Product
                    </DialogTitle>
                    <DialogDescription>
                        Complete all sections to create a detailed product listing
                    </DialogDescription>
                </DialogHeader>

                {displayErrors()}

                <form onSubmit={handleCreateProduct}>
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
                        <div className="flex-1 text-sm text-muted-foreground">
                            Fill all required fields (*) to enable submission
                        </div>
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
                                disabled={isLoading || !isFormValid()}>
                                {isLoading ? (
                                    <>Loading...</>
                                ) : (
                                    <>
                                        <Package className="h-4 w-4 mr-2" />
                                        Create Product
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