import type { RootLoaderData } from "@/types";
import { Await, Link, useRouteLoaderData } from "react-router";
import { CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function InterviewsList() {
    
    const {interviewsPromise} = useRouteLoaderData<RootLoaderData>("root") ?? {};
    
    return (
        <Await resolve={interviewsPromise}>
            {(interviews) => <CardContent className="space-y-2">
                {interviews?.sort((a, b) => b.date - a.date).map(i => 
                    <Link className="block" key={i.id} to={`/interview/${i.id}`}>
                        <div className="border-2 border-border rounded-2xl p-2 flex justify-between">
                            <div className="flex flex-col justify-between space-y-2 sm:px-1">
                                <div className="flex space-x-2">
                                    <h5>{i.title}</h5>
                                    <Badge 
                                        className="w-fit h-fit"
                                        variant={i.status === "Done" ? "secondary" : "default"}
                                    >
                                        {i.status}
                                    </Badge>
                                </div>
                                <p className="text-muted-foreground">
                                    {new Date(i.date).toLocaleString()}
                                </p>
                            </div>
                            <p className={`${!i.score && "text-muted-foreground"} place-self-center text-xl max-sm:hidden p-2`}>
                                {i.score ?? "--"}
                            </p>
                        </div>
                    </Link>
                )}
            </CardContent>}
        </Await>
        
    );
}