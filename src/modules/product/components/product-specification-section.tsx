import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Specifications } from "@/constants/product-type";
import { X } from 'lucide-react';
import React, { useCallback } from 'react';

interface ProductSpecificationsSectionProps {
    specifications: Specifications[];
    presetSpecifications: Array<{ icon: React.ReactNode; specificationName: string; specificationDetail: string }>;
    onAddSpecification: (spec: { specificationName: string; specificationDetail: string }) => void;
    onRemoveSpecification: (index: number) => void;
    onSpecificationChange: (index: number, field: 'specificationName' | 'specificationDetail', value: string) => void;
};

const ProductSpecificationsSection = React.memo(({
    specifications,
    presetSpecifications,
    onAddSpecification,
    onRemoveSpecification,
    onSpecificationChange,
}: ProductSpecificationsSectionProps) => {

    const handleSpecNameChange = useCallback((index: number, value: string) => {
        onSpecificationChange(index, 'specificationName', value);
    }, [onSpecificationChange]);

    const handleSpecDetailChange = useCallback((index: number, value: string) => {
        onSpecificationChange(index, 'specificationDetail', value);
    }, [onSpecificationChange]);

    return (
        <div className="space-y-6">
            <div>
                <h4 className="text-sm font-medium mb-3">Quick Add Preset Specifications</h4>
                <div className="flex flex-wrap gap-2">
                    {presetSpecifications.map((preset) => (
                        <Button
                            key={preset.specificationName}
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => onAddSpecification({
                                specificationName: preset.specificationName,
                                specificationDetail: preset.specificationDetail
                            })}
                            disabled={specifications.some(s => s.specificationName === preset.specificationName)}
                            className="gap-2"
                        >
                            {preset.icon}
                            {preset.specificationName}
                        </Button>
                    ))}
                </div>
            </div>

            <div className="space-y-4">
                <h4 className="text-sm font-medium">Current Specifications</h4>
                {specifications.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No specifications added yet.</p>
                ) : (
                    <div className="space-y-3">
                        {specifications.map((spec, index) => (
                            <SpecificationRow
                                key={index}
                                index={index}
                                spec={spec}
                                onRemove={onRemoveSpecification}
                                onSpecNameChange={handleSpecNameChange}
                                onSpecDetailChange={handleSpecDetailChange}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
});

interface SpecificationRowProps {
    index: number;
    spec: Specifications;
    onRemove: (index: number) => void;
    onSpecNameChange: (index: number, value: string) => void;
    onSpecDetailChange: (index: number, value: string) => void;
};

const SpecificationRow = React.memo(({
    index,
    spec,
    onRemove,
    onSpecNameChange,
    onSpecDetailChange
}: SpecificationRowProps) => {
    return (
        <div className="flex gap-3 items-start">
            <div className="flex-1 grid grid-cols-2 gap-3">
                <div>
                    <label className="text-xs font-medium mb-1 block">
                        Key
                    </label>
                    <Input
                        placeholder="e.g., Processor"
                        required
                        value={spec.specificationName}
                        onChange={(e) => onSpecNameChange(index, e.target.value)}
                    />
                </div>
                <div>
                    <label className="text-xs font-medium mb-1 block">
                        Value
                    </label>
                    <Input
                        placeholder="e.g., Intel Core i7"
                        required
                        value={spec.specificationDetail}
                        onChange={(e) => onSpecDetailChange(index, e.target.value)}
                    />
                </div>
            </div>
            <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => onRemove(index)}
                className="mt-6"
            >
                <X className="h-4 w-4" />
            </Button>
        </div>
    );
});

ProductSpecificationsSection.displayName = 'ProductSpecificationsSection';
SpecificationRow.displayName = 'SpecificationRow';

export default ProductSpecificationsSection;