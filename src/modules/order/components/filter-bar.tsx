import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { OrderStatus, orderStatusConfig } from '@/constants/type';
import { ArrowUpDown, Filter, Search } from 'lucide-react';

interface FiltersBarProps {
    searchQuery: string;
    setSearchQuery: (value: string) => void;
    statusFilter: OrderStatus | 'ALL';
    setStatusFilter: (value: OrderStatus | 'ALL') => void;
    sortBy: 'newest' | 'oldest' | 'total_high' | 'total_low';
    setSortBy: (value: 'newest' | 'oldest' | 'total_high' | 'total_low') => void;
}

export default function FiltersBar({
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    sortBy,
    setSortBy,
}: FiltersBarProps) {
    return (
        <Card>
            <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row items-center gap-4">
                    <div className="flex-1 w-full">
                        <div className="relative hover:text-blue-600">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                placeholder="Search orders by ID or product name..."
                                className="pl-10"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                        <div className="flex items-center gap-2">
                            <Label htmlFor="status-filter" className="hidden sm:inline-flex">
                                <Filter className="h-4 w-4" />
                            </Label>
                            <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as OrderStatus | 'ALL')}>
                                <SelectTrigger id="status-filter" className="w-full sm:w-[180px] hover:text-blue-600 cursor-pointer">
                                    <SelectValue placeholder="Filter by status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="ALL">All Status</SelectItem>
                                    {Object.values(OrderStatus).map((status) => (
                                        <SelectItem className='hover:text-blue-600 hover:bg-blue-100 cursor-pointer' key={status} value={status}>
                                            {orderStatusConfig[status].label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="flex items-center gap-2">
                            <Label htmlFor="sort-by" className="hidden sm:inline-flex">
                                <ArrowUpDown className="h-4 w-4" />
                            </Label>
                            <Select value={sortBy} onValueChange={(value: 'newest' | 'oldest' | 'total_high' | 'total_low') => setSortBy(value)}>
                                <SelectTrigger id="sort-by" className="w-full sm:w-[180px] hover:text-blue-600 cursor-pointer">
                                    <SelectValue placeholder="Sort by" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem className='hover:text-blue-600 hover:bg-blue-100 cursor-pointer' value="newest">Newest First</SelectItem>
                                    <SelectItem className='hover:text-blue-600 hover:bg-blue-100 cursor-pointer' value="oldest">Oldest First</SelectItem>
                                    <SelectItem className='hover:text-blue-600 hover:bg-blue-100 cursor-pointer' value="total_high">Total: High to Low</SelectItem>
                                    <SelectItem className='hover:text-blue-600 hover:bg-blue-100 cursor-pointer' value="total_low">Total: Low to High</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};