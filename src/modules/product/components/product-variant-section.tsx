import type { Variants } from "@/constants/product-type";
import VariantInput from "./variant-input";

interface ProductVariantsSectionProps {
    variants: Variants[];
    onRemoveVariant: (index: number) => void;
    onVariantChange: (index: number, field: keyof Variants, value: string | number) => void;
};

export default function ProductVariantsSection({
    variants,
    onRemoveVariant,
    onVariantChange,
}: ProductVariantsSectionProps) {
    return (
        <div className="space-y-4">
            {variants.map((variant, index) => (
                <VariantInput
                    key={index}
                    index={index}
                    variant={variant}
                    canRemove={variants.length > 1}
                    onRemoveVariant={onRemoveVariant}
                    onVariantChange={onVariantChange}
                />
            ))}
        </div>
    );
};
