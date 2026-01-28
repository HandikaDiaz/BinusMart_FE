
import type { Products, Variants } from "./product-type";

export const Category = {
    ELECTRONICS: 'ELECTRONICS',
    FASHION: 'FASHION',
    HOME: 'HOME',
    BOOKS: 'BOOKS',
    SPORTS: 'SPORTS',
    OTHER: 'OTHER'
} as const;

export type Category = typeof Category[keyof typeof Category];

export const Role = {
    USER: 'USER',
    ADMIN: 'ADMIN'
} as const;

export type Role = typeof Role[keyof typeof Role];

export const PaymentMethod = {
    COD: 'COD',
    CREDIT_CARD: 'CREDIT_CARD',
    BANK_TRANSFER: 'BANK_TRANSFER',
    E_WALLET: 'E_WALLET'
} as const;

export type PaymentMethod = typeof PaymentMethod[keyof typeof PaymentMethod];

export const OrderStatus = {
    PENDING: 'PENDING',
    PROCESSING: 'PROCESSING',
    SHIPPED: 'SHIPPED',
    DELIVERED: 'DELIVERED',
    CANCELLED: 'CANCELLED'
} as const;

export type OrderStatus = typeof OrderStatus[keyof typeof OrderStatus];

export interface User {
    id: string;
    name: string;
    email: string;
    role: Role;
    avatar: string | null;
    createdAt: Date;
    updatedAt: Date;
}

export interface CartItem {
    id: string;
    cartId: string;
    productId: string;
    quantity: number;
    price: number;
    product: Products;
}

export interface Cart {
    id: string;
    quantity: number;
    status: string;
    userId: string;
    productId: string;
    product: Products;
    variantsId: string;
    variant: Variants;
    createdAt: Date;
    updatedAt: Date;
    paymentMethod?: PaymentMethod;
    isPaid?: boolean;
    paidAt?: string | null;
    deliveredAt?: string | null;
    shippingAddress?: {
        street: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
    };
    shippingPrice?: number;
}

export interface Image {
    id: string;
    url: string;
    isPrimary: boolean;
}

export interface OrderItem {
    id: string;
    productId: string;
    name: string;
    quantity: number;
    price: number;
    image: string;
}

export interface Address {
    id: string;
    orderId: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    phone: string;
}

export interface Order {
    id: string;
    userId: string;
    items: OrderItem[];
    shippingAddress: Address;
    paymentMethod: PaymentMethod;
    status: OrderStatus;
    itemsPrice: number;
    shippingPrice: number;
    taxPrice: number;
    totalPrice: number;
    isPaid: boolean;
    paidAt?: Date;
    isDelivered: boolean;
    deliveredAt?: Date;
    createdAt: Date;
    updatedAt: Date;
}


export interface OrderItemDetail extends OrderItem {
    orderId: string;
    product: {
        id: string;
        name: string;
        images: string[];
        price: number;
        category: Category;
    };
}

export interface OrderDetail extends Order {
    user: User;
    items: OrderItemDetail[];
    shippingAddress: Address;
}

export const orderStatusConfig: Record<OrderStatus, {
    label: string;
    color: string;
    bgColor: string;
    icon: string;
}> = {
    [OrderStatus.PENDING]: {
        label: 'Pending',
        color: 'text-yellow-600',
        bgColor: 'bg-yellow-100',
        icon: '⏳',
    },
    [OrderStatus.PROCESSING]: {
        label: 'Processing',
        color: 'text-blue-600',
        bgColor: 'bg-blue-100',
        icon: '🔄',
    },
    [OrderStatus.SHIPPED]: {
        label: 'Shipped',
        color: 'text-purple-600',
        bgColor: 'bg-purple-100',
        icon: '🚚',
    },
    [OrderStatus.DELIVERED]: {
        label: 'Delivered',
        color: 'text-green-600',
        bgColor: 'bg-green-100',
        icon: '✅',
    },
    [OrderStatus.CANCELLED]: {
        label: 'Cancelled',
        color: 'text-red-600',
        bgColor: 'bg-red-100',
        icon: '❌',
    },
};

export const paymentMethodConfig: Record<PaymentMethod, {
    label: string;
    icon: string;
}> = {
    [PaymentMethod.COD]: {
        label: 'Cash on Delivery',
        icon: '💵',
    },
    [PaymentMethod.CREDIT_CARD]: {
        label: 'Credit Card',
        icon: '💳',
    },
    [PaymentMethod.BANK_TRANSFER]: {
        label: 'Bank Transfer',
        icon: '🏦',
    },
    [PaymentMethod.E_WALLET]: {
        label: 'E-Wallet',
        icon: '📱',
    },
};

export interface WishlistItem {
    id: string;
    userId: string;
    productId: string;
    product: Products;
    addedAt: Date;
}

export interface Wishlist {
    id: string;
    userId: string;
    items: WishlistItem[];
    updatedAt: Date;
}

export interface CartItemDetail extends CartItem {
    product: Products;
}

export interface CartDetail extends Cart {
    user: User;
    items: CartItemDetail[];
    subtotal: number;
    shipping: number;
    tax: number;
    total: number;
    createdAt: Date;
    updatedAt: Date;
}