import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Category } from '@/constants/type';
import { ChevronRight } from "lucide-react";

interface CategoryProps {
    categories: { label: string; value: string }[];
    selectedCategory: string;
    setSelectedCategory: (value: string) => void;
};


function getCategoryIcon(category: string) {
    const icons: Record<string, string> = {
        [Category.ELECTRONICS]: '💻',
        [Category.FASHION]: '👕',
        [Category.HOME]: '🏠',
        [Category.BOOKS]: '📚',
        [Category.SPORTS]: '⚽',
        [Category.OTHER]: '📦',
    };
    return icons[category] || '📦';
}

export default function CategoryFilter({
    categories,
    selectedCategory,
    setSelectedCategory
}: CategoryProps) {
    return (
        <Card className="border-none shadow-white">
            <CardHeader className="w-full flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Shop by Category</h2>
                <Button
                    variant="ghost"
                    className="gap-1 hover:text-blue-600"
                    onClick={() => setSelectedCategory("ALL")}>
                    View All
                    <ChevronRight className="h-4 w-4" />
                </Button>
            </CardHeader>
            <CardContent className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                {categories.filter(c => c.value !== 'ALL').map((category) => (
                    <Button
                        key={category.value}
                        variant="outline"
                        className={`
                            h-auto flex-col py-4 px-2 gap-2 rounded-lg hover:border-blue-600 hover:bg-blue-100
                ${selectedCategory === category.value ? 'border-blue-600  bg-blue-100' : ''}`}
                        onClick={() => setSelectedCategory(category.value)}
                    >
                        <div className="text-2xl mb-1">
                            {getCategoryIcon(category.value)}
                        </div>
                        <span className="text-xs font-medium">{category.label}</span>
                    </Button>
                ))}
            </CardContent>
        </Card>
    );
};