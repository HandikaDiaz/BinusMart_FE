import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Specifications } from "@/constants/product-type";
import { Code, Globe } from 'lucide-react';
import type { productType } from "../schema/product-create.schema";
import ProductSpecificationsSection from "./product-specification-section";
import ProductTagsSection from "./product-tag-section";

interface SpecificationsTabProps {
    specifications: Specifications[];
    newSpecKey: string;
    tags: string[];
    tagInput: string;
    formData: productType;
    onAddSpecification: () => void;
    onAddPresetSpecification: (spec: { specificationName: string; specificationDetail: string }) => void;
    onRemoveSpecification: (index: number) => void;
    onSpecificationChange: (index: number, field: 'specificationName' | 'specificationDetail', value: string) => void;
    onAddTag: () => void;
    onRemoveTag: (tag: string) => void;
    onTagKeyPress: (e: React.KeyboardEvent) => void;
    onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onTagInputChange: (value: string) => void;
    onNewSpecKeyChange: (value: string) => void;
}

export default function SpecificationsTab({
    specifications,
    newSpecKey,
    tags,
    tagInput,
    formData,
    onAddSpecification,
    onAddPresetSpecification,
    onRemoveSpecification,
    onSpecificationChange,
    onAddTag,
    onRemoveTag,
    onTagKeyPress,
    onInputChange,
    onTagInputChange,
    onNewSpecKeyChange,
}: SpecificationsTabProps) {
    const presetSpecifications = [
        { icon: <div>⚙️</div>, specificationName: 'Processor', specificationDetail: '' },
        { icon: <div>💾</div>, specificationName: 'RAM', specificationDetail: '' },
        { icon: <div>💿</div>, specificationName: 'Storage', specificationDetail: '' },
        { icon: <div>🖥️</div>, specificationName: 'Display', specificationDetail: '' },
        { icon: <div>🔋</div>, specificationName: 'Battery', specificationDetail: '' },
        { icon: <div>📷</div>, specificationName: 'Camera', specificationDetail: '' },
        { icon: <div>⚡</div>, specificationName: 'Power', specificationDetail: '' },
        { icon: <div>📊</div>, specificationName: 'Performance', specificationDetail: '' },
    ];

    return (
        <>
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                            <Code className="h-5 w-5" />
                            Specifications & Details
                        </h3>
                        <div className="flex gap-2">
                            <Input
                                id="specs"
                                placeholder="Add new spec key"
                                value={newSpecKey}
                                onChange={(e) => onNewSpecKeyChange(e.target.value)}
                                onKeyPress={onTagKeyPress}
                                className="w-48"
                            />
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={onAddSpecification}
                                disabled={!newSpecKey.trim()}
                            >
                                Add
                            </Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <ProductSpecificationsSection
                        specifications={specifications}
                        presetSpecifications={presetSpecifications}
                        onAddSpecification={onAddPresetSpecification}
                        onRemoveSpecification={onRemoveSpecification}
                        onSpecificationChange={onSpecificationChange}
                    />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                        <Globe className="h-5 w-5" />
                        SEO Optimization
                    </h3>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="metaTitle">Meta Title</Label>
                        <Input
                            id="metaTitle"
                            name="metaTitle"
                            placeholder="SEO title for search engines"
                            value={formData.metaTitle}
                            onChange={onInputChange}
                        />
                        <p className="text-xs text-muted-foreground">
                            Recommended: 50-60 characters
                        </p>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="metaDescription">Meta Description</Label>
                        <Textarea
                            id="metaDescription"
                            name="metaDescription"
                            placeholder="SEO description for search engines"
                            rows={3}
                            value={formData.metaDescription}
                            onChange={onInputChange}
                        />
                        <p className="text-xs text-muted-foreground">
                            Recommended: 150-160 characters
                        </p>
                    </div>

                    <ProductTagsSection
                        tags={tags}
                        tagInput={tagInput}
                        onTagInputChange={onTagInputChange}
                        onAddTag={onAddTag}
                        onRemoveTag={onRemoveTag}
                        onTagKeyPress={onTagKeyPress}
                    />
                </CardContent>
            </Card>
        </>
    );
};
