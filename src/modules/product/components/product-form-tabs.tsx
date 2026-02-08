import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Images, Specifications, Variants } from "@/constants/product-type";
import { Category } from '@/constants/type';
import React from 'react';
import type { productType } from "../schema/product-create.schema";
import BasicInformationTab from './basic-information-tab';
import PricingTab from './pricing-tab';
import SpecificationsTab from './specifications-tab';
import VariantsTab from './variant-tab';

interface ProductFormTabsProps {
    activeTab: string;
    onTabChange: (value: string) => void;
    formData: productType;

    images: Images[];
    categories: Category[];
    onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onCategoryChange: (value: Category) => void;
    onAddImage: () => void;
    onRemoveImage: (index: number) => void;
    onImageChange: (index: number, value: string) => void;

    variants: Variants[];
    onAddVariant: () => void;
    onRemoveVariant: (index: number) => void;
    onVariantChange: (index: number, field: keyof Variants, value: string | number) => void;

    tags: string[];
    tagInput: string;
    newSpecKey: string;
    specifications: Specifications[];
    onAddSpecification: () => void;
    onAddPresetSpecification: (spec: { specificationName: string; specificationDetail: string }) => void;
    onRemoveSpecification: (index: number) => void;
    onSpecificationChange: (index: number, field: 'specificationName' | 'specificationDetail', value: string) => void;
    onAddTag: () => void;
    onRemoveTag: (tag: string) => void;
    onTagKeyPress: (e: React.KeyboardEvent) => void;
    onTagInputChange: (value: string) => void;
    onNewSpecKeyChange: (value: string) => void;
};

export default function ProductFormTabs({
    activeTab,
    onTabChange,
    formData,
    images,
    categories,
    variants,
    onInputChange,
    onCategoryChange,
    onAddImage,
    onRemoveImage,
    onImageChange,
    onAddVariant,
    onRemoveVariant,
    onVariantChange,
    tags,
    tagInput,
    newSpecKey,
    specifications,
    onAddSpecification,
    onAddPresetSpecification,
    onRemoveSpecification,
    onSpecificationChange,
    onAddTag,
    onRemoveTag,
    onTagKeyPress,
    onTagInputChange,
    onNewSpecKeyChange
}: ProductFormTabsProps) {
    return (
        <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
            <TabsList className="grid grid-cols-5 mb-6 gap-3">
                <TabsTrigger value="basic">Basic</TabsTrigger>
                <TabsTrigger value="pricing">Pricing</TabsTrigger>
                <TabsTrigger value="variants">Variants</TabsTrigger>
                <TabsTrigger value="specs">Specifications</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-6">
                <BasicInformationTab
                    formData={formData}
                    images={images}
                    categories={categories}
                    onInputChange={onInputChange}
                    onCategoryChange={onCategoryChange}
                    onAddImage={onAddImage}
                    onRemoveImage={onRemoveImage}
                    onImageChange={onImageChange}
                />
            </TabsContent>

            <TabsContent value="pricing" className="space-y-6">
                <PricingTab
                    formData={formData}
                    variants={variants}
                    onVariantChange={onVariantChange}
                    onInputChange={onInputChange}
                />
            </TabsContent>

            <TabsContent value="variants" className="space-y-6">
                <VariantsTab
                    variants={variants}
                    onAddVariant={onAddVariant}
                    onRemoveVariant={onRemoveVariant}
                    onVariantChange={onVariantChange}
                />
            </TabsContent>

            <TabsContent value="specs" className="space-y-6">
                <SpecificationsTab
                    specifications={specifications}
                    newSpecKey={newSpecKey}
                    tags={tags}
                    tagInput={tagInput}
                    formData={formData}
                    onAddSpecification={onAddSpecification}
                    onAddPresetSpecification={onAddPresetSpecification}
                    onRemoveSpecification={onRemoveSpecification}
                    onSpecificationChange={onSpecificationChange}
                    onAddTag={onAddTag}
                    onRemoveTag={onRemoveTag}
                    onTagKeyPress={onTagKeyPress}
                    onInputChange={onInputChange}
                    onTagInputChange={onTagInputChange}
                    onNewSpecKeyChange={onNewSpecKeyChange}
                />
            </TabsContent>
        </Tabs>
    );
};
