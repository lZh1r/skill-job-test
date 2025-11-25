import { Suspense } from "react";
import InterviewsList from "./InterviewsList";
import { Card, CardContent } from "@/components/ui/card";

export default function MyInterviewsCard() {
    
    return (
        <Card className="row-span-2">
            <Suspense fallback={
                <CardContent className="space-y-2">
                    {Array.from({ length: 10 }, (_, i) => (
                        <div key={i} className="w-full rounded-2xl bg-neutral-600 animate-pulse p-8" />
                    ))}
                </CardContent>
            }>
                <InterviewsList/>
            </Suspense>
            
        </Card>
    );
}