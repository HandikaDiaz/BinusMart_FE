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
import { Category } from '@/constants/type';
import { AlertCircle, Ruler, Type } from 'lucide-react';
import type { productType } from "../schema/product-create.schema";
import ProductImagesSection from "./product-image-section";
import type { Images } from "@/constants/product-type";

interface BasicInformationTabProps {
  formData: productType;
  images: Images[];
  categories: Category[];
  onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onCategoryChange: (value: Category) => void;
  onAddImage: () => void;
  onRemoveImage: (index: number) => void;
  onImageChange: (index: number, value: string) => void;
};

export default function BasicInformationTab({
  formData,
  images,
  categories,
  onInputChange,
  onCategoryChange,
  onAddImage,
  onRemoveImage,
  onImageChange,
}: BasicInformationTabProps) {
  const units = ['CM', 'INCH', 'MM'];
  const weightUnits = ['KG', 'G', 'LB'];

  return (
    <>
      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Type className="h-5 w-5" />
            Basic Information
          </h3>
        </CardHeader>
        <CardContent className="space-y-4 ">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2  w-full">
              <Label htmlFor="productName" className="flex items-center gap-1">
                Product Name *
                <AlertCircle className="h-3 w-3 text-muted-foreground" />
              </Label>
              <Input
                id="productName"
                name="productName"
                placeholder="Enter product name"
                value={formData.productName}
                onChange={onInputChange}
                required
              />
            </div>

            <div className="space-y-2 w-full">
              <Label htmlFor="category" className="flex items-center gap-1 w-full">
                Category *
                <AlertCircle className="h-3 w-3 text-muted-foreground" />
              </Label>
              <Select
                value={formData.category}
                onValueChange={onCategoryChange}
                required
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="shortDescription">Short Description</Label>
            <Textarea
              id="shortDescription"
              name="shortDescription"
              placeholder="Brief product summary (max 200 characters)"
              rows={2}
              maxLength={200}
              value={formData.shortDescription}
              onChange={onInputChange}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="fullDescription" className="flex items-center gap-1">
              Full Description *
              <AlertCircle className="h-3 w-3 text-muted-foreground" />
            </Label>
            <Textarea
              id="fullDescription"
              name="fullDescription"
              placeholder="Detailed product description, features, benefits..."
              rows={6}
              value={formData.fullDescription}
              onChange={onInputChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="material">Material</Label>
            <Input
              id="material"
              name="material"
              placeholder="e.g., Plastic, Metal"
              value={formData.material}
              onChange={onInputChange}
            />
          </div>

          <div className="space-y-4 pt-4 border-t">
            <h4 className="font-medium flex items-center gap-2">
              <Ruler className="h-4 w-4" />
              Dimensions & Weight
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="length">Length</Label>
                <Input
                  id="length"
                  name="length"
                  type="number"
                  min="0"
                  step="0.1"
                  placeholder="0"
                  value={formData.length}
                  onChange={onInputChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="width">Width</Label>
                <Input
                  id="width"
                  name="width"
                  type="number"
                  min="0"
                  step="0.1"
                  placeholder="0"
                  value={formData.width}
                  onChange={onInputChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="height">Height</Label>
                <Input
                  id="height"
                  name="height"
                  type="number"
                  min="0"
                  step="0.1"
                  placeholder="0"
                  value={formData.height}
                  onChange={onInputChange}
                />
              </div>

              <div className="space-y-2">
                <Label>Unit</Label>
                <Select
                  value={formData.dimensionUnit}
                  onValueChange={(value) =>
                    onInputChange({ target: { name: 'dimensionUnit', value } } as React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {units.map(unit => (
                      <SelectItem key={unit} value={unit}>{unit}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="weight">Weight</Label>
                <div className="flex gap-2">
                  <Input
                    id="weight"
                    name="weight"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0"
                    value={formData.weight}
                    onChange={onInputChange}
                  />
                  <Select
                    value={formData.weightUnit}
                    onValueChange={(value) =>
                      onInputChange({ target: { name: 'weightUnit', value } } as React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>)
                    }
                  >
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {weightUnits.map(unit => (
                        <SelectItem key={unit} value={unit}>{unit}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <ProductImagesSection
        images={images}
        onAddImage={onAddImage}
        onRemoveImage={onRemoveImage}
        onImageChange={onImageChange}
      />
    </>
  );
};
