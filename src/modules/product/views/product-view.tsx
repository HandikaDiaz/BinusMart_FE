import { Button } from '@/components/ui/button';
import ProductCard from '@/components/ui/product-card';
import { useLocation } from 'react-router-dom';
import CreateProductModal from '../components/add-product';
import { useGetAllProductUser } from '../hooks/useProducts';
import { Package } from 'lucide-react';

export default function ProductsView() {
    const { data, isLoading } = useGetAllProductUser();
    const location = useLocation();

    if (isLoading) {
        return (
            <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    };

    const isProductsPage = location.pathname === '/products';
    const hasProducts = data && data.length > 0;

    return (
        <div className="space-y-8">
            <div className="text-center">
                <div>
                    <h1 className="text-3xl font-bold mb-2">My Products</h1>
                    <p className="text-gray-600">Manage your products</p>
                </div>
                {hasProducts && (
                    <div className="mt-4 flex gap-2 justify-center">
                        <Button>
                            <CreateProductModal />
                        </Button>
                    </div>
                )}
            </div>

            {hasProducts ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {data.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            isProductsPage={isProductsPage}
                        />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
                    <div className="mb-4 p-4 bg-gray-100 rounded-full">
                        <Package className="h-12 w-12 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">No products yet</h3>
                    <p className="text-gray-600 mb-6 text-center max-w-md">
                        You haven't created any products yet. Start by adding your first product to showcase in your store.
                    </p>
                    <div className="flex gap-3">
                        <Button>
                            <CreateProductModal />
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
};