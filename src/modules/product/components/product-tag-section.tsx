import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tag, X } from 'lucide-react';

interface ProductTagsSectionProps {
    tags: string[];
    tagInput: string;
    onTagInputChange: (value: string) => void;
    onAddTag: () => void;
    onRemoveTag: (tag: string) => void;
    onTagKeyPress: (e: React.KeyboardEvent) => void;
}

export default function ProductTagsSection({
    tags,
    tagInput,
    onTagInputChange,
    onAddTag,
    onRemoveTag,
    onTagKeyPress,
}: ProductTagsSectionProps) {
    return (
        <div className="space-y-3">
            <Label htmlFor="tags">Tags</Label>
            <div className="flex gap-2">
                <Input
                    id="tags"
                    placeholder="Add tags (e.g., electronics, laptop, gaming)"
                    value={tagInput}
                    onChange={(e) => onTagInputChange(e.target.value)}
                    onKeyPress={onTagKeyPress}
                    className="flex-1"
                />
                <Button
                    type="button"
                    variant="outline"
                    onClick={onAddTag}
                    disabled={!tagInput.trim()}
                >
                    Add
                </Button>
            </div>

            {tags.length > 0 ? (
                <div className="flex flex-wrap gap-2 mt-2">
                    {tags.map((tag) => (
                        <div
                            key={tag}
                            className="inline-flex items-center gap-1 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm"
                        >
                            <Tag className="h-3 w-3" />
                            {tag}
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => onRemoveTag(tag)}
                                className="h-4 w-4 ml-1 hover:bg-transparent"
                            >
                                <X className="h-3 w-3" />
                            </Button>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-sm text-muted-foreground">
                    Add tags to help customers find your product
                </p>
            )}
        </div>
    );
}