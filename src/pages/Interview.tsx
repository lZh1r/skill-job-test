import DetailsFallback from "@/components/Interview/DetailsFallback";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { InterviewLoaderData } from "@/types";
import { Suspense } from "react";
import { Await, useRouteLoaderData } from "react-router";

export default function Interview() {
    const {detailsPromise} = useRouteLoaderData<InterviewLoaderData>("interview") ?? {};
    
    return (
        <div className="w-full h-screen flex justify-center items-center">
            <Suspense fallback={<DetailsFallback/>}>
                <Await resolve={detailsPromise}>
                    {
                        (interview) => 
                        <Card className="w-full max-w-md">
                            <CardHeader>
                                <CardTitle className="flex space-x-2">
                                    <h1 className="place-self-center">
                                        {interview?.title} 
                                    </h1>
                                    <Badge className="w-fit h-fit">
                                        {interview?.status}
                                    </Badge>
                                </CardTitle>
                                <CardDescription className="text-muted-foreground">
                                    {new Date(interview?.date ?? 0).toLocaleDateString()}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <p>Involved skills:</p>
                                {
                                    interview?.skills.map(s => 
                                        <div key={s.name} className="flex flex-col space-y-2 border-2 border-border p-2 rounded-2xl">
                                            <div className="flex space-x-2">
                                                <h4 className="place-self-center">{s.name}</h4>
                                                <p className="text-xl">{s.score ?? "--"}</p>
                                            </div>
                                            <p className="text-sm text-muted-foreground">{s.advice}</p>
                                        </div>
                                    )
                                }
                            </CardContent>
                        </Card>
                    }
                </Await>
            </Suspense>
        </div>
    );
}