import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ImageIcon, Plus } from 'lucide-react';
import ImageInput from "./image-input";
import type { Images } from "@/constants/product-type";

interface ProductImagesSectionProps {
    images: Images[];
    onAddImage: () => void;
    onRemoveImage: (index: number) => void;
    onImageChange: (index: number, value: string) => void;
}

export default function ProductImagesSection({
    images,
    onAddImage,
    onRemoveImage,
    onImageChange,
}: ProductImagesSectionProps) {
    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                        <ImageIcon className="h-5 w-5" />
                        Product Images
                    </h3>
                    {images.length < 10 && (
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={onAddImage}
                        >
                            <Plus className="h-4 w-4 mr-2" />
                            Add Image
                        </Button>
                    )}
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                {images.map((image, index) => (
                    <ImageInput
                        key={index}
                        index={index}
                        image={image}
                        isMain={index === 0}
                        canRemove={images.length > 1}
                        onImageChange={onImageChange}
                        onRemoveImage={onRemoveImage}
                    />
                ))}
            </CardContent>
        </Card>
    );
};
