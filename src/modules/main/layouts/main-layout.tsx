import { Outlet } from 'react-router-dom';
import Footer from '../components/footer';
import Navbar from '../components/navbar';
import { ToastContainer } from "react-toastify";

export default function DashboardLayout() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />

            <main className="flex-1">
                <div className="container mx-auto p-7">
                    <Outlet />
                </div>
            </main>

            <ToastContainer
                position="bottom-right"
                autoClose={4000}
                hideProgressBar={false}
                closeOnClick draggable
                pauseOnHover />
            <Footer />
        </div>
    );
};