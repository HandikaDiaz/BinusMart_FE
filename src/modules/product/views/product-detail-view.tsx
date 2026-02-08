import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from '@/components/ui/carousel';
import { Progress } from '@/components/ui/progress';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { formatCurrency } from '@/lib/utils';
import useCreateCart from '@/modules/cart/hooks/useCreateCart';
import {
    ArrowLeft,
    ChevronRight,
    Heart,
    MessageSquare,
    Minus,
    Package,
    Plus,
    RefreshCw,
    Share2,
    Shield,
    ShoppingCart,
    Star,
    Store,
    Truck
} from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import useGetProductDetails from '../hooks/useProduct';
import { toast } from 'react-toastify';
import { useAuth } from '@/hooks/use-auth';

const CATEGORY_COLORS: Record<string, string> = {
    ELECTRONICS: 'bg-blue-100 text-blue-800',
    FASHION: 'bg-pink-100 text-pink-800',
    HOME: 'bg-green-100 text-green-800',
    BOOKS: 'bg-purple-100 text-purple-800',
    SPORTS: 'bg-orange-100 text-orange-800',
    OTHER: 'bg-gray-100 text-gray-800'
} as const;

export default function ProductDetailView() {
    const { user } = useAuth();
    const { id } = useParams<{ id: string }>();
    const { createCartAsync } = useCreateCart();
    const { data: productData, isLoading } = useGetProductDetails(id!);
    const navigate = useNavigate();
    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [selectedVariantName, setSelectedVariantName] = useState<string>('');
    const [isInWishlist, setIsInWishlist] = useState(false);

    if (isLoading) {
        return (
            <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    };
    const primaryVariant = productData?.variants.find(v => v.isPrimary) || productData?.variants[0];

    const getSelectedVariant = () => {
        if (selectedVariantName && productData) {
            return productData.variants.find(v => v.variantName === selectedVariantName);
        }
        return primaryVariant;
    };

    const getSelectedVariantId = () => {
        const variant = getSelectedVariant();
        return variant?.id || '';
    };

    const currentStock = getSelectedVariant()?.stock || primaryVariant?.stock || 0;
    const currentPrice = getSelectedVariant()?.price || primaryVariant?.price || 0;

    if (!productData) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <Package className="h-12 w-12 text-gray-400" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Product Not Found</h2>
                <p className="text-gray-500 mb-6">The product you're looking for doesn't exist.</p>
                <Button onClick={() => navigate('/')}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Home
                </Button>
            </div>
        );
    }

    const handleAddToCart = () => {
        if (!user) {
            toast.warning("Please login to add item to cart");
            return;
        }
        const variantId = getSelectedVariantId();
        createCartAsync({
            quantity: quantity,
            productId: productData.id,
            variantId: variantId
        });
        toast.success("Item added to cart");
    };

    const handleToggleWishlist = () => {
        setIsInWishlist(!isInWishlist);
    };

    const handleShare = () => {
        toast.success("Link copied to clipboard");
        navigator.clipboard.writeText(window.location.href);
    };

    const incrementQuantity = () => {
        if (quantity < currentStock) {
            setQuantity(quantity + 1);
        }
    };

    const decrementQuantity = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    const categoryColor = CATEGORY_COLORS[productData.category] || CATEGORY_COLORS.OTHER;

    const primaryImage = productData.image.find(img => img.isPrimary) || productData.image[0];

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <nav className="flex items-center space-x-2 text-sm text-gray-500">
                <Link to="/" className="hover:text-primary">Home</Link>
                <ChevronRight className="h-4 w-4" />
                <Link to="/" className="hover:text-primary">Products</Link>
                <ChevronRight className="h-4 w-4" />
                <Link to={`/`} className="hover:text-primary">
                    {productData.category}
                </Link>
                <ChevronRight className="h-4 w-4" />
                <span className="text-gray-900 font-medium truncate">{productData.productName}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <div className="relative aspect-square overflow-hidden rounded-xl border bg-white">
                        <img
                            src={productData.image[selectedImage]?.url || primaryImage?.url}
                            alt={productData.productName}
                            className="w-full h-full object-cover p-4"
                        />
                        <Badge className={`absolute top-6 left-6 ${categoryColor} font-semibold`}>
                            {productData.category}
                        </Badge>
                        <div className="absolute top-6 right-6 flex gap-2">
                            <Button
                                variant="secondary"
                                size="icon"
                                className="bg-white/90 hover:bg-gray-100 hover:text-red-500"
                                onClick={handleToggleWishlist}
                            >
                                <Heart className={`h-5 w-5 ${isInWishlist ? 'fill-red-500 text-red-500' : ''}`} />
                            </Button>
                            <Button
                                variant="secondary"
                                size="icon"
                                className="bg-white/90 hover:bg-gray-100 hover:text-blue-500"
                                onClick={handleShare}
                            >
                                <Share2 className="h-5 w-5" />
                            </Button>
                        </div>
                    </div>

                    {productData.image.length > 1 && (
                        <Carousel className="w-full">
                            <CarouselContent>
                                {productData.image.map((image, index) => (
                                    <CarouselItem key={index} className="basis-1/4">
                                        <Button
                                            variant="outline"
                                            className={`w-full h-24 p-1 ${selectedImage === index
                                                ? 'border-primary ring-2 ring-primary/20'
                                                : ''
                                                }`}
                                            onClick={() => setSelectedImage(index)}
                                        >
                                            <img
                                                src={image.url}
                                                alt={`${productData.productName} ${index + 1}`}
                                                className="w-full h-full object-cover rounded"
                                            />
                                        </Button>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                            {productData.image.length > 4 && (
                                <>
                                    <CarouselPrevious className="-left-2" />
                                    <CarouselNext className="-right-2" />
                                </>
                            )}
                        </Carousel>
                    )}
                </div>

                <div className="space-y-6">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">{productData.productName}</h1>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="flex items-center gap-2">
                                <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`h-5 w-5 ${i < 4
                                                ? 'fill-yellow-400 text-yellow-400'
                                                : 'fill-gray-200 text-gray-200'
                                                }`}
                                        />
                                    ))}
                                </div>
                                <span className="font-medium">4.0</span>
                                <span className="text-gray-500">
                                    ({productData.reviews.length} reviews)
                                </span>
                            </div>
                            <Badge variant="outline" className={`text-green-600 border-green-200 ${currentStock === 0 ? 'hidden' : ''}`}>
                                In Stock: {currentStock}
                            </Badge>
                            {currentStock === 0 && (
                                <Badge variant="destructive">Out of Stock</Badge>
                            )}
                        </div>
                        <p className="text-gray-600">{productData.shortDescription}</p>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-xl">
                        <div className="flex items-baseline gap-3 mb-4">
                            <span className="text-4xl font-bold">
                                {formatCurrency(currentPrice)}
                            </span>
                        </div>

                        <div className="space-y-3">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Truck className="h-4 w-4" />
                                <span>Free shipping on orders over Rp 50.000</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Package className="h-4 w-4" />
                                <span>Estimated delivery: 2-4 business days</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Shield className="h-4 w-4" />
                                <span>{productData.warrantyPeriod}-month warranty</span>
                            </div>
                        </div>
                    </div>

                    {productData.variants.length > 1 && (
                        <div>
                            <h3 className="font-semibold mb-3">Select Variant:</h3>
                            <Select value={selectedVariantName} onValueChange={setSelectedVariantName}>
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select a variant" />
                                </SelectTrigger>
                                <SelectContent>
                                    {productData.variants.map((variant, index) => (
                                        <SelectItem
                                            key={`${variant.variantName}-${index}`}
                                            value={variant.variantName}
                                        >
                                            {variant.variantName} - {formatCurrency(variant.price)}
                                            {variant.stock === 0 && ' (Out of Stock)'}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    )}

                    <div className="space-y-4">
                        <div>
                            <h3 className="font-semibold mb-3">Quantity:</h3>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center border rounded-lg">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={decrementQuantity}
                                        disabled={quantity <= 1 || currentStock === 0}
                                        className="h-12 w-12"
                                    >
                                        <Minus className="h-4 w-4" />
                                    </Button>
                                    <span className="w-16 text-center text-lg font-medium">
                                        {quantity}
                                    </span>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={incrementQuantity}
                                        disabled={quantity >= currentStock || currentStock === 0}
                                        className="h-12 w-12"
                                    >
                                        <Plus className="h-4 w-4" />
                                    </Button>
                                </div>
                                <div className="text-sm text-gray-500">
                                    {currentStock > 0 ? (
                                        <>
                                            Only {currentStock} items left
                                            <Progress
                                                value={(currentStock - quantity) / currentStock * 100}
                                                className="mt-1"
                                            />
                                        </>
                                    ) : (
                                        <span className="text-red-500">Out of stock</span>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button
                                size="lg"
                                className="flex-1 h-14 hover:bg-gray-200 transition-colors"
                                variant="outline"
                                onClick={handleAddToCart}
                                disabled={currentStock === 0}
                            >
                                <ShoppingCart className="mr-2 h-5 w-5" />
                                Add to Cart
                            </Button>
                        </div>
                    </div>

                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-3">
                                    <Avatar className="h-12 w-12">
                                        <AvatarFallback>
                                            {productData.seller.name.charAt(0)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h4 className="font-semibold">{productData.seller.name}</h4>
                                            <Badge variant="outline" className="text-xs">
                                                Verified Seller
                                            </Badge>
                                        </div>
                                        <div className="text-sm text-gray-500 mt-1">
                                            {productData.seller.email}
                                        </div>
                                    </div>
                                </div>
                                <Button variant="outline">
                                    <Store className="mr-2 h-4 w-4" />
                                    Visit Store
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            <Tabs defaultValue="description" className="w-full">
                <TabsList className="grid w-full grid-cols-4 gap-4">
                    <TabsTrigger value="description">Description</TabsTrigger>
                    <TabsTrigger value="specifications">Specifications</TabsTrigger>
                    <TabsTrigger value="reviews">Reviews ({productData.reviews.length})</TabsTrigger>
                    <TabsTrigger value="shipping">Shipping & Returns</TabsTrigger>
                </TabsList>

                <TabsContent value="description" className="space-y-6 p-6">
                    <div className="prose max-w-none">
                        <h3 className="text-xl font-bold mb-4">Product Details</h3>
                        <p>{productData.fullDescription}</p>

                        {productData.tag && productData.tag.length > 0 && (
                            <div className="mt-6">
                                <h4 className="font-semibold mb-2">Tags:</h4>
                                <div className="flex flex-wrap gap-2">
                                    {productData.tag.map((tag, index) => (
                                        <Badge key={index} variant="secondary">
                                            {tag}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </TabsContent>

                <TabsContent value="specifications" className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h3 className="font-semibold mb-4">Product Specifications</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between py-2 border-b">
                                    <span className="text-gray-600">Dimensions</span>
                                    <span className="font-medium">
                                        {productData.length} × {productData.width} × {productData.height} {productData.dimensionUnit}
                                    </span>
                                </div>
                                <div className="flex justify-between py-2 border-b">
                                    <span className="text-gray-600">Weight</span>
                                    <span className="font-medium">
                                        {productData.weight} {productData.weightUnit}
                                    </span>
                                </div>
                                <div className="flex justify-between py-2 border-b">
                                    <span className="text-gray-600">Material</span>
                                    <span className="font-medium">{productData.material}</span>
                                </div>
                                <div className="flex justify-between py-2 border-b">
                                    <span className="text-gray-600">Warranty</span>
                                    <span className="font-medium">
                                        {productData.warrantyPeriod} months ({productData.warrantyType})
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold mb-4">Product Information</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between py-2 border-b">
                                    <span className="text-gray-600">Category</span>
                                    <span className="font-medium">{productData.category}</span>
                                </div>
                                <div className="flex justify-between py-2 border-b">
                                    <span className="text-gray-600">Status</span>
                                    <span className="font-medium">
                                        {productData.isActive ? 'Active' : 'Inactive'}
                                        {productData.isFeatured && ' • Featured'}
                                    </span>
                                </div>
                                <div className="flex justify-between py-2 border-b">
                                    <span className="text-gray-600">Variants Available</span>
                                    <span className="font-medium">{productData.variants.length}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {productData.variants.length > 0 && (
                        <div className="mt-8">
                            <h3 className="font-semibold mb-4">Available Variants</h3>
                            <div className="overflow-x-auto">
                                <table className="w-full border-collapse border border-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="border border-gray-200 px-4 py-2 text-left">Variant</th>
                                            <th className="border border-gray-200 px-4 py-2 text-left">Color</th>
                                            <th className="border border-gray-200 px-4 py-2 text-left">Size</th>
                                            <th className="border border-gray-200 px-4 py-2 text-left">Price</th>
                                            <th className="border border-gray-200 px-4 py-2 text-left">Stock</th>
                                            <th className="border border-gray-200 px-4 py-2 text-left">SKU</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {productData.variants.map((variant, index) => (
                                            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                                <td className="border border-gray-200 px-4 py-2">
                                                    {variant.variantName}
                                                    {variant.isPrimary && (
                                                        <Badge className="ml-2" variant="outline">Primary</Badge>
                                                    )}
                                                </td>
                                                <td className="border border-gray-200 px-4 py-2">{variant.color}</td>
                                                <td className="border border-gray-200 px-4 py-2">{variant.size}</td>
                                                <td className="border border-gray-200 px-4 py-2">{formatCurrency(variant.price)}</td>
                                                <td className="border border-gray-200 px-4 py-2">
                                                    <span className={variant.stock === 0 ? 'text-red-500' : ''}>
                                                        {variant.stock}
                                                    </span>
                                                </td>
                                                <td className="border border-gray-200 px-4 py-2 font-mono text-sm">
                                                    {variant.SKU}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </TabsContent>

                <TabsContent value="reviews" className="p-6">
                    {productData.reviews.length === 0 ? (
                        <div className="text-center py-12">
                            <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                            <h3 className="text-lg font-semibold mb-2">No Reviews Yet</h3>
                            <p className="text-gray-500">Be the first to review this product!</p>
                            <Button className="mt-4">Write a Review</Button>
                        </div>
                    ) : (
                        <div>
                            <p>Reviews will be displayed here</p>
                        </div>
                    )}
                </TabsContent>

                <TabsContent value="shipping" className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="font-semibold mb-4">Shipping Information</h3>
                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <Truck className="h-5 w-5 text-primary mt-0.5" />
                                    <div>
                                        <h4 className="font-medium mb-1">Standard Shipping</h4>
                                        <p className="text-gray-600 text-sm">
                                            3-5 business days • Free on orders over Rp 50.000
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Package className="h-5 w-5 text-primary mt-0.5" />
                                    <div>
                                        <h4 className="font-medium mb-1">Express Shipping</h4>
                                        <p className="text-gray-600 text-sm">
                                            1-2 business days • Rp 25.000 flat rate
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold mb-4">Return & Warranty</h3>
                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <RefreshCw className="h-5 w-5 text-primary mt-0.5" />
                                    <div>
                                        <h4 className="font-medium mb-1">30-Day Returns</h4>
                                        <p className="text-gray-600 text-sm">
                                            Full refund within 30 days of purchase
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Shield className="h-5 w-5 text-primary mt-0.5" />
                                    <div>
                                        <h4 className="font-medium mb-1">Warranty Details</h4>
                                        <p className="text-gray-600 text-sm">
                                            {productData.warrantyDetail}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
};  