import { Button } from "@/components/ui/button";
import { X, Menu } from "lucide-react";

interface MobileButtonProps {
    isMobile: boolean;
    setIsMobile: (value: boolean) => void;
};

export default function MobileButton({
    isMobile,
    setIsMobile,
}: MobileButtonProps) {
    return (
        <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsMobile(!isMobile)}
        >
            {isMobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
    );
};