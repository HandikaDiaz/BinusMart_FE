import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ProductCard from "@/components/ui/product-card";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import type { Products } from "@/constants/product-type";
import { Search, X, Filter } from "lucide-react";

interface AllProductProps {
    filteredProducts: Products[];
    selectedCategory: string;
    setSelectedCategory: (value: string) => void;
    setSearchQuery: (value: string) => void;
    sortBy: string;
    setSortBy: (value: string) => void;
    sortOptions: { value: string; label: string }[];
    categories: { label: string; value: string }[];
    searchQuery: string; // Tambah prop ini
}

export default function AllProduct({
    filteredProducts,
    selectedCategory,
    setSelectedCategory,
    setSearchQuery,
    sortBy,
    setSortBy,
    sortOptions,
    categories,
    searchQuery, // Terima prop searchQuery
}: AllProductProps) {
    // Handler untuk clear search
    const handleClearSearch = () => {
        setSearchQuery('');
    };

    // Handler untuk clear semua filter
    const handleClearAllFilters = () => {
        setSelectedCategory('ALL');
        setSearchQuery('');
        setSortBy('featured');
    };

    // Cek apakah ada filter aktif
    const hasActiveFilters = selectedCategory !== 'ALL' || searchQuery.trim() !== '' || sortBy !== 'featured';
    console.log(searchQuery);


    return (
        <Card className="border-none shadow-none">
            <CardHeader className="space-y-4">
                {/* Header dengan title dan active filters */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-col">
                        <CardTitle className="text-2xl font-bold">
                            {selectedCategory === 'ALL' ? 'All Products' :
                                categories.find(c => c.value === selectedCategory)?.label}
                        </CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-sm text-gray-500">
                                {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
                            </span>

                            {/* Tampilkan search query jika ada */}
                            {searchQuery && (
                                <Badge variant="secondary" className="text-xs">
                                    Search: "{searchQuery}"
                                </Badge>
                            )}

                            {/* Tampilkan category jika bukan ALL */}
                            {selectedCategory !== 'ALL' && (
                                <Badge variant="outline" className="text-xs">
                                    {categories.find(c => c.value === selectedCategory)?.label}
                                </Badge>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        {/* Clear All Filters button */}
                        {hasActiveFilters && (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleClearAllFilters}
                                className="h-9 px-3 text-sm"
                            >
                                <X className="h-3 w-3 mr-1" />
                                Clear All
                            </Button>
                        )}

                        <Select value={sortBy} onValueChange={setSortBy}>
                            <SelectTrigger className="w-[180px] hover:text-blue-600 hover:bg-blue-50 cursor-pointer">
                                <div className="flex items-center gap-2">
                                    <Filter className="h-3 w-3" />
                                    <SelectValue placeholder="Sort by" />
                                </div>
                            </SelectTrigger>
                            <SelectContent className="bg-white shadow-lg border">
                                <SelectGroup>
                                    <SelectLabel className="text-xs font-semibold text-gray-500">
                                        Sort Options
                                    </SelectLabel>
                                    {sortOptions.map((option) => (
                                        <SelectItem
                                            className="hover:text-blue-600 hover:bg-blue-50 cursor-pointer py-2"
                                            key={option.value}
                                            value={option.value}
                                        >
                                            {option.label}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* Active Filters Summary */}
                {hasActiveFilters && (
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t">
                        <span className="text-sm text-gray-500 mr-2">Active filters:</span>

                        {/* Search filter badge */}
                        {searchQuery && (
                            <Badge
                                variant="secondary"
                                className="flex items-center gap-1 pl-2 pr-1 py-1"
                            >
                                <span>Search: "{searchQuery}"</span>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="h-4 w-4 p-0 hover:bg-transparent"
                                    onClick={handleClearSearch}
                                >
                                    <X className="h-3 w-3" />
                                </Button>
                            </Badge>
                        )}

                        {/* Category filter badge */}
                        {selectedCategory !== 'ALL' && (
                            <Badge
                                variant="outline"
                                className="flex items-center gap-1 pl-2 pr-1 py-1"
                            >
                                <span>
                                    Category: {categories.find(c => c.value === selectedCategory)?.label}
                                </span>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="h-4 w-4 p-0 hover:bg-transparent"
                                    onClick={() => setSelectedCategory('ALL')}
                                >
                                    <X className="h-3 w-3" />
                                </Button>
                            </Badge>
                        )}

                        {/* Sort filter badge */}
                        {sortBy !== 'featured' && (
                            <Badge
                                variant="outline"
                                className="flex items-center gap-1 pl-2 pr-1 py-1"
                            >
                                <span>
                                    Sort: {sortOptions.find(s => s.value === sortBy)?.label}
                                </span>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="h-4 w-4 p-0 hover:bg-transparent"
                                    onClick={() => setSortBy('featured')}
                                >
                                    <X className="h-3 w-3" />
                                </Button>
                            </Badge>
                        )}
                    </div>
                )}
            </CardHeader>

            <CardContent>
                {filteredProducts.length > 0 ? (
                    <>
                        {/* Product Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredProducts.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))}
                        </div>

                        {/* Pagination atau Load More bisa ditambahkan di sini */}
                        {filteredProducts.length >= 12 && (
                            <div className="mt-8 text-center">
                                <Button variant="outline" className="px-8">
                                    Load More Products
                                </Button>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="text-center py-12">
                        <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                            <Search className="h-12 w-12 text-gray-400" />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">No products found</h3>
                        <p className="text-gray-500 mb-4 max-w-md mx-auto">
                            {searchQuery
                                ? `No products match your search for "${searchQuery}". Try a different search term.`
                                : `No products found in ${selectedCategory === 'ALL' ? 'all categories' : categories.find(c => c.value === selectedCategory)?.label}.`
                            }
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            {searchQuery && (
                                <Button
                                    variant="outline"
                                    onClick={handleClearSearch}
                                    className="gap-2"
                                >
                                    <X className="h-4 w-4" />
                                    Clear Search
                                </Button>
                            )}

                            {selectedCategory !== 'ALL' && (
                                <Button
                                    variant="outline"
                                    onClick={() => setSelectedCategory('ALL')}
                                    className="gap-2"
                                >
                                    <X className="h-4 w-4" />
                                    Clear Category Filter
                                </Button>
                            )}

                            <Button
                                onClick={handleClearAllFilters}
                                className="gap-2"
                            >
                                View All Products
                            </Button>
                        </div>

                        {/* Suggestions jika search tidak menghasilkan */}
                        {searchQuery && filteredProducts.length === 0 && (
                            <div className="mt-8 pt-6 border-t">
                                <h4 className="text-sm font-medium mb-3">Search Suggestions:</h4>
                                <div className="flex flex-wrap justify-center gap-2">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setSearchQuery('electronics')}
                                    >
                                        Electronics
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setSearchQuery('clothing')}
                                    >
                                        Clothing
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setSearchQuery('home')}
                                    >
                                        Home & Garden
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setSearchQuery('books')}
                                    >
                                        Books
                                    </Button>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}