import { Outlet, useLocation, useNavigate } from "react-router";
import { ModeToggle } from "./mode-toggle";
import { Button } from "./ui/button";
import { ArrowLeft } from "lucide-react";

export default function AppLayout() {
    const location = useLocation();
    const navigate = useNavigate();
    return (
        <>
            <div className="absolute p-4 left-0 w-fit">
                {location.pathname !== "/" && 
                    <Button
                        size={"icon"}
                        variant={"outline"}
                        onClick={() => navigate("/")}
                    >
                        <ArrowLeft/>
                    </Button>
                }
            </div>
            <div className="absolute p-4 right-0 w-fit">
                <ModeToggle/>
            </div>
            <Outlet/>
        </>
    );
}