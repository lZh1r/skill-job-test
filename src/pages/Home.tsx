import MyRoleCard from "@/components/MyRoleCard";
import { Card } from "@/components/ui/card";

export default function Home() {
    
    return (
        <div className="w-full h-screen max-md:flex max-md:flex-col md:grid grid-cols-3 grid-rows-2 max-sm:px-8 max-sm:py-16 sm:p-16 gap-4">
            <aside className="col-span-1 flex flex-col space-y-4">
                <MyRoleCard/>
            </aside>
            <main className="col-span-2 row-span-2 md:grid grid-rows-subgrid">
                <Card className="row-span-2">
                    
                </Card>
            </main>
        </div>
    );
}