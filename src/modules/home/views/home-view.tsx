import { Category } from '@/constants/type';
import { useState, useMemo, useEffect, useCallback } from 'react';
import CategoryFilter from '../components/category-filter';
import OpeningCard from '../components/opening-card';
import PromotionCard from '../components/promotion-card';
import useGetAllProduct from '@/modules/product/hooks/useProducts';
import AllProduct from '../components/all-product';
import { useDebounce } from '@/hooks/use-search';
import { Button } from '@/components/ui/button';

export default function HomeView() {
    const { data: productsData, isLoading } = useGetAllProduct();

    const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('featured');

    const debouncedSearchQuery = useDebounce(searchQuery, 300);

    const categories = [
        { value: 'ALL', label: 'All Categories' },
        { value: Category.ELECTRONICS, label: 'Electronics' },
        { value: Category.FASHION, label: 'Fashion' },
        { value: Category.HOME, label: 'Home & Garden' },
        { value: Category.BOOKS, label: 'Books' },
        { value: Category.SPORTS, label: 'Sports' },
        { value: Category.OTHER, label: 'Other' },
    ];

    const sortOptions = [
        { value: 'featured', label: 'Featured' },
        { value: 'newest', label: 'Newest' },
        { value: 'price_low', label: 'Price: Low to High' },
        { value: 'price_high', label: 'Price: High to Low' },
        { value: 'rating', label: 'Top Rated' },
    ];

    const handleSearch = useCallback(() => {
        console.log('Performing search for:', searchQuery);
    }, [searchQuery]);

    const filteredProducts = useMemo(() => {
        if (!productsData) return [];

        return productsData
            .filter(product => {
                const matchesCategory = selectedCategory === 'ALL' || product.category === selectedCategory;
                if (!matchesCategory) return false;

                if (debouncedSearchQuery.trim() === '') return true;

                const query = debouncedSearchQuery.toLowerCase().trim();

                if (product.productName?.toLowerCase().includes(query)) return true;

                if (product.shortDescription?.toLowerCase().includes(query)) return true;

                if (product.fullDescription?.toLowerCase().includes(query)) return true;

                if (product.tag?.some(tag => tag.toLowerCase().includes(query))) return true;

                if (product.variants?.some(variant =>
                    variant.color?.toLowerCase().includes(query) ||
                    variant.size?.toLowerCase().includes(query) ||
                    variant.SKU?.toLowerCase().includes(query) ||
                    variant.variantName?.toLowerCase().includes(query)
                )) return true;

                return false;
            })
            .sort((a, b) => {
                const getProductPrice = (product: any) => {
                    const primaryVariant = product.variants?.find((v: any) => v.isPrimary) || product.variants?.[0];
                    return primaryVariant?.price || 0;
                };

                const getProductRating = (product: any) => {
                    if (!product.reviews?.length) return 0;
                    const total = product.reviews.reduce((acc: number, review: any) => acc + (review.rating || 0), 0);
                    return total / product.reviews.length;
                };

                switch (sortBy) {
                    case 'newest':
                        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
                    case 'price_low':
                        return getProductPrice(a) - getProductPrice(b);
                    case 'price_high':
                        return getProductPrice(b) - getProductPrice(a);
                    case 'rating':
                        return getProductRating(b) - getProductRating(a);
                    case 'featured':
                    default:
                        if (a.isFeatured && !b.isFeatured) return -1;
                        if (!a.isFeatured && b.isFeatured) return 1;
                        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
                }
            });
    }, [productsData, selectedCategory, debouncedSearchQuery, sortBy]);

    useEffect(() => {
        console.log('Search results:', filteredProducts.length);
    }, [filteredProducts]);

    return (
        <div className="space-y-8">
            <OpeningCard
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                onSearch={handleSearch}
            />

            <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
            />

            {isLoading ? (
                <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
            ) : (
                <>
                    <AllProduct
                        filteredProducts={filteredProducts}
                        selectedCategory={selectedCategory}
                        setSelectedCategory={setSelectedCategory}
                        setSearchQuery={setSearchQuery}
                        sortBy={sortBy}
                        setSortBy={setSortBy}
                        sortOptions={sortOptions}
                        categories={categories}
                        searchQuery={searchQuery}
                    />

                    {filteredProducts.length === 0 && searchQuery && (
                        <div className="text-center py-12">
                            <h3 className="text-xl font-semibold mb-2">No products found</h3>
                            <p className="text-muted-foreground">
                                Try adjusting your search or filter to find what you're looking for.
                            </p>
                            <Button
                                variant="outline"
                                className="mt-4"
                                onClick={() => {
                                    setSearchQuery('');
                                    setSelectedCategory('ALL');
                                }}
                            >
                                Clear Search
                            </Button>
                        </div>
                    )}
                </>
            )}

            <PromotionCard />
        </div>
    );
}