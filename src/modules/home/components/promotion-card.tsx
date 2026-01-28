import { Button } from "@/components/ui/button";

export default function PromotionCard() {
    return (
        <section className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-8 text-white">
            <div className="max-w-2xl">
                <h3 className="text-2xl font-bold mb-2">Special Weekend Sale!</h3>
                <p className="mb-6 opacity-90">
                    Get up to 50% off on selected items. Limited time offer. Shop now before it's gone!
                </p>
                <Button variant="secondary" className="bg-white text-purple-600 hover:bg-gray-100">
                    Shop the Sale
                </Button>
            </div>
        </section>
    );
};