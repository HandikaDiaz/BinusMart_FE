import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { Variants } from "@/constants/product-type";
import { AlertCircle, Box, DollarSign, Shield } from 'lucide-react';
import type { productType } from "../schema/product-create.schema";

interface PricingTabProps {
    formData: productType;
    variants: Variants[];
    onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onVariantChange: (index: number, field: keyof Variants, value: string | number) => void;
};

export default function PricingTab({
    formData,
    variants,
    onInputChange,
    onVariantChange
}: PricingTabProps) {
    const defaultVariant = variants[0] || { name: 'Default', price: '', stock: '', sku: '', color: '', size: '' };

    return (
        <>
            <Card>
                <CardHeader>
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                        <DollarSign className="h-5 w-5" />
                        Pricing & Inventory (Default Variant)
                    </h3>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex flex-cols-1 md:flex-cols-3 gap-4">
                        <div className="space-y-2 w-full">
                            <Label htmlFor="price" className="flex items-center gap-1">
                                Price (Rp) *
                                <AlertCircle className="h-3 w-3 text-muted-foreground" />
                            </Label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    id="price"
                                    name="price"
                                    type="number"
                                    min="0"
                                    step="100"
                                    placeholder="0"
                                    className="pl-10"
                                    value={defaultVariant.price || ''}
                                    onChange={(e) => onVariantChange(0, 'price', e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2 w-full">
                            <Label htmlFor="stock" className="flex items-center gap-1">
                                Stock *
                                <AlertCircle className="h-3 w-3 text-muted-foreground" />
                            </Label>
                            <div className="relative">
                                <Box className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    id="stock"
                                    name="stock"
                                    type="number"
                                    min="0"
                                    placeholder="0"
                                    className="pl-10"
                                    value={defaultVariant.stock || ''}
                                    onChange={(e) => onVariantChange(0, 'stock', e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t">
                        <h4 className="font-medium flex items-center gap-2">
                            <Shield className="h-4 w-4" />
                            Warranty Information
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="warrantyPeriod">Warranty Period (Months)</Label>
                                <Input
                                    id="warrantyPeriod"
                                    name="warrantyPeriod"
                                    type="number"
                                    min="0"
                                    placeholder="0"
                                    value={formData.warrantyPeriod}
                                    onChange={onInputChange}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="warrantyType">Warranty Type</Label>
                                <Select
                                    value={formData.warrantyType}
                                    onValueChange={(value) =>
                                        onInputChange({ target: { name: 'warrantyType', value } } as React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>)
                                    }
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="MANUFACTURER">Manufacturer</SelectItem>
                                        <SelectItem value="SELLER">Seller</SelectItem>
                                        <SelectItem value="INTERNATIONAL">International</SelectItem>
                                        <SelectItem value="LIMITED">Limited</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="warrantyDetail">Warranty Details</Label>
                            <Textarea
                                id="warrantyDetail"
                                name="warrantyDetail"
                                placeholder="Warranty coverage details..."
                                rows={2}
                                value={formData.warrantyDetail}
                                onChange={onInputChange}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>
        </>
    );
};
