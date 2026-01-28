import useCarts from '@/modules/cart/hooks/useCarts';
import FiltersBar from '../components/filter-bar';
import HelpSection from '../components/help-section';
import OrdersHeader from '../components/order-header';
import { OrdersList } from '../components/order-list';
import OrderSummary from '../components/order-summary';
import { StatsCards } from '../components/stats-card';
import useOrders from '../hooks/useOrder';

export default function OrdersView() {
    const { data: orders } = useCarts();
    console.log(orders);
    const {
        searchQuery,
        statusFilter,
        sortBy,
        filteredOrders,
        setSearchQuery,
        setStatusFilter,
        setSortBy,
    } = useOrders({ orders });

    return (
        <div className="space-y-8">
            <OrdersHeader />

            <StatsCards orders={orders} />

            <FiltersBar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                sortBy={sortBy}
                setSortBy={setSortBy}
            />

            <OrdersList
                filteredOrders={filteredOrders}
                searchQuery={searchQuery}
                statusFilter={statusFilter}
                setSearchQuery={setSearchQuery}
                setStatusFilter={setStatusFilter}
            />

            {filteredOrders.length > 0 && (
                <OrderSummary filteredOrders={filteredOrders} />
            )}

            <HelpSection />
        </div>
    );
};