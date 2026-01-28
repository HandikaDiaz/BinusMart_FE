import { Category } from '@/constants/type';

export interface Products {
    id: string;
    productName: string;
    fullDescription: string;
    image: Images[];
    shortDescription: string;

    category: Category;

    length: number;
    width: number;
    height: number;
    dimensionUnit: string;

    weight: number;
    weightUnit: string;

    material: string;

    warrantyPeriod: number;
    warrantyType: string;
    warrantyDetail: string;

    variants: Variants[];

    specifications: Specifications[];

    reviews: Review[];

    metaTitle: string;
    metaDescription: string;
    tag: string[];

    seller: Seller;
    sellerId: string;

    isActive: boolean;
    isFeatured: boolean;

    createdAt: Date;
    updatedAt: Date;
}

export interface Images {
    url: string;
    isPrimary: boolean;
};

export interface Variants {
    id?: string;
    variantName: string;
    price: number;
    stock: number;
    SKU: string;
    color: string;
    size: string;
    isPrimary: boolean;
};

export interface Specifications {
    specificationName: string;
    specificationDetail: string;
};

export interface Review {
    comment: string;
    helpfulCount: number;
};

export interface ProductDimensions {
    length: number;
    width: number;
    height: number;
    unit: string;
    weight: number;
    weightUnit: string;
};

export interface ProductWarranty {
    warrantyPeriod: number;
    warrantyType: 'month' | 'year';
    warrantyDetail: string;
};

export interface Seller {
    id: string;
    name: string;
    email: string;
    avatar: string;
};

export interface ProductShipping {
    packageWeight: number;
    processingTime: number;
    origin: string;
};

export enum DimensionUnit {
    CM = 'cm',
    M = 'm',
    INCH = 'inch'
}

export enum WeightUnit {
    KG = 'kg',
    G = 'g',
    LB = 'lb'
}

export enum WarrantyType {
    MANUFACTURER = 'Manufacturer',
    SELLER = 'Seller',
    NONE = 'None'
}

export enum ProcessingTime {
    ONE_DAY = '1',
    TWO_DAYS = '2',
    THREE_DAYS = '3',
    FIVE_DAYS = '5',
    SEVEN_DAYS = '7'
}

export enum ShippingClass {
    STANDARD = 'standard',
    EXPRESS = 'express',
    SAME_DAY = 'same_day'
}