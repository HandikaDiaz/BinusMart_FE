import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import NavSearch from "@/modules/main/components/nav-search";
import { Sparkles } from "lucide-react";

interface OpeningCardProps {
    searchQuery: string;
    setSearchQuery: (value: string) => void;
    onSearch?: () => void;
}

export default function OpeningCard({
    searchQuery,
    setSearchQuery,
    onSearch
}: OpeningCardProps) {
    const handleSearch = () => {
        if (onSearch) {
            onSearch();
        } else {
            console.log('Searching for:', searchQuery);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    return (
        <Card className="relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-blue-300 text-white">
            <div className="container mx-auto p-2 lg:p-8">
                <CardHeader className="max-w-2xl">
                    <div className="flex items-center gap-2 mb-4">
                        <Sparkles className="h-5 w-5" />
                        <Badge variant="secondary" className="bg-white/20 text-white">
                            Limited Time Offer
                        </Badge>
                    </div>
                    <h1 className="mb-4 text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                        Discover Amazing Products
                        <span className="block text-blue-100">At Unbeatable Prices</span>
                    </h1>
                </CardHeader>
                <CardContent>
                    <CardTitle className="mb-8 text-lg opacity-90 max-w-xl">
                        Shop the latest trends in electronics, fashion, home decor and more with free shipping on orders over $50.
                    </CardTitle>
                </CardContent>
                <CardFooter className="w-full flex flex-col lg:flex-row items-center gap-4">
                    <div className="w-full lg:flex-1" onKeyDown={handleKeyDown}>
                        <NavSearch
                            searchQuery={searchQuery}
                            setSearchQuery={setSearchQuery}
                            placeholder="Search products, categories, brands..."
                            className="w-full"
                        />
                    </div>
                    <Button
                        onClick={handleSearch}
                        size="lg"
                        className="rounded-full h-12 px-8 text-black hover:text-white bg-white hover:bg-blue-600 transition-colors whitespace-nowrap"
                    >
                        Search
                    </Button>
                </CardFooter>
            </div>
        </Card>
    );
}