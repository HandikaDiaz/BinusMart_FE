import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Variants } from "@/constants/product-type";
import { X } from 'lucide-react';
import React from "react";

interface VariantInputProps {
    index: number;
    variant: Variants;
    canRemove: boolean;
    onRemoveVariant: (index: number) => void;
    onVariantChange: (index: number, field: keyof Variants, value: string | number) => void;
};

const VariantInput = React.memo(({
    index,
    variant,
    canRemove,
    onRemoveVariant,
    onVariantChange,
}: VariantInputProps) => {
    return (
        <div className="p-4 border rounded-lg space-y-4">
            <div className="flex items-center justify-between">
                <h4 className="font-medium">Variant {index + 1}</h4>
                {canRemove && (
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        onClick={() => onRemoveVariant(index)}
                    >
                        <X className="h-4 w-4" />
                    </Button>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div className="space-y-2">
                    <Label>Variant Name *</Label>
                    <Input
                        placeholder="e.g., Blue, Large"
                        value={variant.variantName}
                        onChange={(e) => onVariantChange(index, 'variantName', e.target.value)}
                        required={index === 0}
                    />
                </div>

                <div className="space-y-2">
                    <Label>Price (Rp) *</Label>
                    <Input
                        type="number"
                        min="0"
                        placeholder="0"
                        value={variant.price}
                        onChange={(e) => onVariantChange(index, 'price', e.target.value)}
                        required={index === 0}
                    />
                </div>

                <div className="space-y-2">
                    <Label>Stock</Label>
                    <Input
                        type="number"
                        min="0"
                        placeholder="0"
                        value={variant.stock}
                        onChange={(e) => onVariantChange(index, 'stock', e.target.value)}
                    />
                </div>

                <div className="space-y-2">
                    <Label>SKU</Label>
                    <Input
                        placeholder="Variant-SKU"
                        value={variant.SKU}
                        onChange={(e) => onVariantChange(index, 'SKU', e.target.value)}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-2">
                    <Label>Color</Label>
                    <Input
                        placeholder="e.g., Red, Blue"
                        value={variant.color}
                        onChange={(e) => onVariantChange(index, 'color', e.target.value)}
                    />
                </div>

                <div className="space-y-2">
                    <Label>Size</Label>
                    <Input
                        placeholder="e.g., S, M, L"
                        value={variant.size}
                        onChange={(e) => onVariantChange(index, 'size', e.target.value)}
                    />
                </div>
            </div>
        </div>
    );
});

VariantInput.displayName = 'VariantInput';

export default VariantInput;