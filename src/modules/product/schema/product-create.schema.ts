import z from "zod";

export const productSchema = z.object({
    productName: z
        .string()
        .nonempty("Product name is required")
        .min(3, "Product name must be at least 3 characters")
        .max(50, "Product name must be at most 50 characters"),
    fullDescription: z
        .string()
        .nonempty("Full description is required")
        .min(3, "Full description must be at least 3 characters")
        .max(10000, "Full description must be at most 10000 characters"),
    images: z
        .array(z.object({
            url: z.string(),
            isPrimary: z.boolean(),
        })),
    shortDescription: z
        .string()
        .nonempty("Short description is required")
        .min(3, "Short description must be at least 3 characters")
        .max(1000, "Short description must be at most 1000 characters"),
    category: z
        .string()
        .nonempty("Category is required"),
    length: z
        .number(),
    width: z
        .number(),
    height: z
        .number(),
    dimensionUnit: z
        .string(),
    weight: z
        .number(),
    weightUnit: z
        .string(),
    material: z
        .string(),
    warrantyPeriod: z
        .number(),
    warrantyType: z
        .string(),
    warrantyDetail: z
        .string(),
    variants: z
        .array(z.object({
            id: z.string().optional(),
            variantName: z.string(),
            price: z.number().nonnegative(),
            stock: z.number().nonnegative(),
            SKU: z.string(),
            color: z.string(),
            size: z.string(),
            isPrimary: z.boolean(),
        })),
    specifications: z
        .array(z.object({
            specificationName: z.string(),
            specificationDetail: z.string(),
        })),
    metaTitle: z
        .string(),
    metaDescription: z
        .string(),
    tag: z
        .array(z.string()),
    isActive: z
        .boolean(),
    isFeatured: z
        .boolean(),
});

export type productType = z.infer<typeof productSchema>;