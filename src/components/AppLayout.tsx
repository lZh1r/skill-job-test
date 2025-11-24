import { Outlet } from "react-router";
import { ModeToggle } from "./mode-toggle";

export default function AppLayout() {
    return (
        <>
            <div className="absolute p-4 right-0 w-fit">
                <ModeToggle/>
            </div>
            <Outlet/>
        </>
    );
}