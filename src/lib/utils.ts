import { PaymentMethod } from '@/constants/type';
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price)
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function formatCurrency(amount: number, currency: string = 'IDR'): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
  }).format(amount)
}

export const formatRelativeTime = (date: Date | string): string => {
  const d = new Date(date);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return formatDate(d);
};

export const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    'PENDING': 'bg-yellow-100 text-yellow-800',
    'PROCESSING': 'bg-blue-100 text-blue-800',
    'SHIPPED': 'bg-purple-100 text-purple-800',
    'DELIVERED': 'bg-green-100 text-green-800',
    'CANCELLED': 'bg-red-100 text-red-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
};

export function generateRandomPaymentMethod(): PaymentMethod {
  const methods = [
    PaymentMethod.COD,
    PaymentMethod.CREDIT_CARD,
    PaymentMethod.BANK_TRANSFER,
    PaymentMethod.E_WALLET,
  ];
  return methods[Math.floor(Math.random() * methods.length)];
};

export function generateRandomDeliveryDate(createdAt: Date): string | null {
  const isDelivered = Math.random() < 0.3;

  if (!isDelivered) return null;

  const createdDate = new Date(createdAt);
  const daysToAdd = Math.floor(Math.random() * 7) + 1;
  const deliveredDate = new Date(createdDate);
  deliveredDate.setDate(createdDate.getDate() + daysToAdd);

  return deliveredDate.toISOString();
};

export function generateRandomIsPaid(): boolean {
  return Math.random() < 0.8;
};

export function generateRandomPaidDate(createdAt: Date): string | null {
  const isPaid = generateRandomIsPaid();

  if (!isPaid) return null;

  const createdDate = new Date(createdAt);
  const hoursToAdd = Math.floor(Math.random() * 48);
  const paidDate = new Date(createdDate);
  paidDate.setHours(createdDate.getHours() + hoursToAdd);

  return paidDate.toISOString();
};

export function generateRandomShippingInfo() {
  const addresses = [
    {
      street: "Jl. Sudirman No. 123",
      city: "Jakarta",
      state: "DKI Jakarta",
      zipCode: "10220",
      country: "Indonesia"
    },
    {
      street: "Jl. Thamrin No. 456",
      city: "Jakarta",
      state: "DKI Jakarta",
      zipCode: "10310",
      country: "Indonesia"
    },
    {
      street: "Jl. Gatot Subroto No. 789",
      city: "Jakarta",
      state: "DKI Jakarta",
      zipCode: "12950",
      country: "Indonesia"
    }
  ];

  const randomAddress = addresses[Math.floor(Math.random() * addresses.length)];
  const shippingPrice = Math.floor(Math.random() * 50000) + 10000;

  return {
    ...randomAddress,
    shippingPrice
  };
};
