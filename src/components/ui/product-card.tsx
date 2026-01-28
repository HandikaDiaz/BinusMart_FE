import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import type { Products } from '@/constants/product-type';
import DeleteProductModal from '@/modules/product/components/delete-product';
import EditProductModal from '@/modules/product/components/edit-product';
import { ShoppingCart, Star } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';

interface ProductCardProps {
    product: Products;
    isProductsPage?: boolean;

}

const CATEGORY_COLORS: Record<string, string> = {
    ELECTRONICS: 'bg-blue-100 text-blue-800',
    FASHION: 'bg-pink-100 text-pink-800',
    HOME: 'bg-green-100 text-green-800',
    BOOKS: 'bg-purple-100 text-purple-800',
    SPORTS: 'bg-orange-100 text-orange-800',
    OTHER: 'bg-gray-100 text-gray-800'
} as const;

const RATING = 3.7;

const ProductCard = React.memo(({
    product,
    isProductsPage,
}: ProductCardProps) => {
    if (!product) return null;

    const categoryColor = CATEGORY_COLORS[product.category] || CATEGORY_COLORS.OTHER;
    const isOutOfStock = product.variants[0].stock === 0;
    const price = product.variants[0].price.toLocaleString('id-ID');
    const sellerInitial = product.seller.name.charAt(0);

    return (
        <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
            <Link to={`/product/${product.id}`}>
                <CardHeader className="relative p-0">
                    <div className="relative aspect-[4/3] overflow-hidden">
                        <img
                            src={product.image[0].url}
                            alt={product.productName}
                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        />

                        <Badge className={`absolute top-2 left-2 ${categoryColor} font-semibold`}>
                            {product.category}
                        </Badge>

                        {isOutOfStock && (
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                <Badge variant="destructive" className="text-lg py-1.5 px-3">
                                    Out of Stock
                                </Badge>
                            </div>
                        )}
                    </div>
                </CardHeader>

                <CardContent className="flex flex-col px-4">
                    <div className="mb-3">
                        <h3 className="font-semibold text-lg line-clamp-1 mb-1">
                            {product.productName}
                        </h3>
                        <p className="text-sm text-gray-600 line-clamp-2">
                            {product.shortDescription}
                        </p>
                    </div>

                    <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xl font-bold text-gray-900">
                                Rp {price}
                            </span>

                            <div className="flex items-center gap-1">
                                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                <span className="font-medium text-gray-900">
                                    {RATING.toFixed(1)}
                                </span>
                                <span className="text-sm text-gray-500 ml-1">
                                    ({product.reviews.length})
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-auto mb-3">
                        <div className="flex items-center gap-2">
                            <Avatar className="h-7 w-7">
                                <AvatarImage
                                    src={product.seller.avatar}
                                    alt={product.seller.name}
                                />
                                <AvatarFallback className="text-xs">
                                    {sellerInitial}
                                </AvatarFallback>
                            </Avatar>
                            <span className="text-sm text-gray-700 truncate">
                                {product.seller.name}
                            </span>
                        </div>
                    </div>
                </CardContent>
            </Link>

            <CardFooter className="flex items-center flex-row w-full px-4 pb-4">
                {isProductsPage ? (
                    <div className='w-full flex flex-row justify-between px-7'>
                        <EditProductModal productId={product.id} />
                        <DeleteProductModal productId={product.id} productName={product.productName} />
                    </div>
                ) : (
                    <Link className='w-full' to={`/product/${product.id}`}>
                        <Button
                            className="w-full hover:text-blue-600"
                            size="lg">
                            <ShoppingCart className="mr-2 h-4 w-4" />
                            View Details
                        </Button>
                    </Link>
                )}
            </CardFooter>
        </Card>
    );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;