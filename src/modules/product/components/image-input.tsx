import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from '@/components/ui/badge';
import { X, ImageIcon } from 'lucide-react';
import type { Images } from "@/constants/product-type";

interface ImageInputProps {
    index: number;
    image: Images;
    isMain: boolean;
    canRemove: boolean;
    onImageChange: (index: number, value: string) => void;
    onRemoveImage: (index: number) => void;
}

export default function ImageInput({
    index,
    image,
    isMain,
    canRemove,
    onImageChange,
    onRemoveImage,
}: ImageInputProps) {
    const isExistingImage = image.url ? image.url : "/placeholder-image.webp";

    return (
        <div className="flex items-start gap-3 p-3 border rounded-lg">
            <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                    <ImageIcon className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Image {index + 1}</span>
                    {isMain && (
                        <Badge variant="outline" className="text-xs">
                            Main Image
                        </Badge>
                    )}
                </div>
                <Input
                    placeholder="https://example.com/product-image.webp"
                    value={image.url}
                    onChange={(e) => onImageChange(index, e.target.value)}
                />
                {image && (
                    <div className="mt-3">
                        <div className="text-xs text-muted-foreground mb-1">Preview:</div>
                        <div className="h-32 w-32 border rounded overflow-hidden">
                            <img
                                src={isExistingImage}
                                alt={`Preview ${index + 1}`}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.style.display = 'none';
                                }}
                            />
                        </div>
                    </div>
                )}
            </div>
            {canRemove && (
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() => onRemoveImage(index)}
                >
                    <X className="h-4 w-4" />
                </Button>
            )}
        </div>
    );
};
