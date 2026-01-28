import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="border-t bg-white">
            <div className="container mx-auto px-9 py-8">
                <div className="flex flex-row w-full justify-center md:grid-cols-4 gap-8">
                    <div className="w-full">
                        <div className="flex items-center gap-2">
                            <span className="text-lg font-bold">BinusMart</span>
                        </div>
                        <p className="text-sm text-gray-600">
                            Your trusted online marketplace for quality products and services.
                        </p>
                    </div>

                    <div className="w-full">
                        <h4 className="font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><Link to="/" className="hover:text-primary">About Us</Link></li>
                            <li><Link to="/" className="hover:text-primary">Contact Us</Link></li>
                            <li><Link to="/" className="hover:text-primary">FAQ</Link></li>
                            <li><Link to="/" className="hover:text-primary">Terms of Service</Link></li>
                        </ul>
                    </div>

                    <div className="w-full">
                        <h4 className="font-semibold mb-4">Customer Service</h4>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><Link to="/" className="hover:text-primary">Help Center</Link></li>
                            <li><Link to="/" className="hover:text-primary">Shipping Info</Link></li>
                            <li><Link to="/" className="hover:text-primary">Returns & Refunds</Link></li>
                            <li><Link to="/" className="hover:text-primary">Privacy Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t text-center text-sm text-gray-500">
                    <p>© {new Date().getFullYear()} BinusMart. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};