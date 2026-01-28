import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { Variants } from "@/constants/product-type";
import { AlertCircle, Layers, Plus } from 'lucide-react';
import ProductVariantsSection from "./product-variant-section";

interface VariantsTabProps {
    variants: Variants[];
    onAddVariant: () => void;
    onRemoveVariant: (index: number) => void;
    onVariantChange: (index: number, field: keyof Variants, value: string | number) => void;
};

const VariantsTab: React.FC<VariantsTabProps> = ({
    variants,
    onAddVariant,
    onRemoveVariant,
    onVariantChange,
}) => {
    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                        <Layers className="h-5 w-5" />
                        Product Variants
                    </h3>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={onAddVariant}
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Variant
                    </Button>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="text-sm text-muted-foreground">
                    Add different versions of this product (size, color, etc.)
                </div>

                <ProductVariantsSection
                    variants={variants}
                    onRemoveVariant={onRemoveVariant}
                    onVariantChange={onVariantChange}
                />

                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                    <div className="flex items-start gap-2">
                        <AlertCircle className="h-4 w-4 text-blue-500 mt-0.5" />
                        <div>
                            <p className="text-sm font-medium">Variant Tips</p>
                            <ul className="text-xs text-muted-foreground mt-1 space-y-1">
                                <li>• First variant will be the default product</li>
                                <li>• Leave variant name empty to skip</li>
                                <li>• Prices can vary between variants</li>
                                <li>• Stock is managed per variant</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default VariantsTab;