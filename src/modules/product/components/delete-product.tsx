import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Trash2, AlertTriangle } from "lucide-react";
import React, { useState } from "react";
import { toast } from "react-toastify";
import useDeleteProduct from "../hooks/useDeleteProduct";

interface DeleteProductModalProps {
    productId: string;
    productName: string;
    children?: React.ReactNode;
}

export default function DeleteProductModal({
    productId,
    productName,
    children
}: DeleteProductModalProps) {
    const [open, setOpen] = useState(false);
    const [confirmationText, setConfirmationText] = useState("");

    const {
        deleteProductAsync,
        isDeleting
    } = useDeleteProduct({
        productId,
    });

    const handleDelete = async () => {
        if (confirmationText !== "DELETE") {
            toast.error("Please type 'DELETE' to confirm");
            return;
        }

        try {
            await deleteProductAsync();
        } catch (error) {
            console.error('❌ Error deleting product:', error);
        }
    };

    const handleOpenChange = (isOpen: boolean) => {
        if (!isOpen) {
            setConfirmationText("");
        }
        setOpen(isOpen);
    };

    const isDeleteEnabled = confirmationText === "DELETE";

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            {children ? (
                <div onClick={() => setOpen(true)} className="cursor-pointer">
                    {children}
                </div>
            ) : (
                <Button className="hover:text-red-600" variant="default" size="sm" onClick={() => setOpen(true)}>
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                </Button>
            )}

            <DialogContent className="bg-white/85 backdrop-opacity-80 backdrop-blur sm:max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <div className="flex items-center gap-2 text-destructive">
                        <AlertTriangle className="h-6 w-6" />
                        <DialogTitle className="text-xl">Delete Product</DialogTitle>
                    </div>
                    <DialogDescription className="text-left">
                        This action cannot be undone. This will permanently delete the product and remove all associated data.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-4">
                    <div className="rounded-lg bg-destructive/10 p-4">
                        <p className="text-sm font-medium text-destructive">
                            <strong>Product to be deleted:</strong>
                        </p>
                        <p className="text-sm mt-1">{productName}</p>
                    </div>

                    <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">
                            To confirm deletion, type <span className="font-bold text-destructive">DELETE</span> below:
                        </p>
                        <input
                            type="text"
                            value={confirmationText}
                            onChange={(e) => setConfirmationText(e.target.value.toUpperCase())}
                            placeholder="Type DELETE to confirm"
                            className="w-full px-3 py-2 border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-destructive/20 focus:border-destructive"
                            autoFocus
                        />
                        <p className="text-xs text-muted-foreground">
                            This extra step prevents accidental deletion.
                        </p>
                    </div>
                </div>

                <DialogFooter className="flex flex-col sm:flex-row gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => setOpen(false)}
                        disabled={isDeleting}
                        className="sm:flex-1"
                    >
                        Cancel
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleDelete}
                        disabled={isDeleting || !isDeleteEnabled}
                        className="sm:flex-1 hover:text-red-600"
                    >
                        {isDeleting ? (
                            <>Deleting...</>
                        ) : (
                            <>
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete Product
                            </>
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}