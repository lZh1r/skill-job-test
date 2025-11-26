import SkillsFallback from "@/components/Skills/SkillsFallback";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { SkillsLoaderData } from "@/types";
import { Suspense } from "react";
import { Await, useRouteLoaderData } from "react-router";

export default function Skills() {
    const { skillsPromise } = useRouteLoaderData<SkillsLoaderData>("skills")!;
    
    return (
        <div className="w-full h-screen flex items-center justify-center">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>
                        Your Skills
                    </CardTitle>
                    <CardDescription>
                        Track your progress, set goals and improve.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="font-semibold">Skill</TableHead>
                                <TableHead className="text-center">Score</TableHead>
                                <TableHead className="text-center">Goal</TableHead>
                                <TableHead className="text-center">Gap</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <Suspense fallback={<SkillsFallback/>}>
                                <Await resolve={skillsPromise}>
                                    {
                                        skills => skills.map(
                                            s => <TableRow key={s.name}>
                                                <TableCell>{s.name}</TableCell>
                                                <TableCell className="text-center">{s.score}</TableCell>
                                                <TableCell className="text-center">{s.target}</TableCell>
                                                <TableCell 
                                                    className={`${s.target! - s.score! >= 20 && "text-destructive"} text-center`}
                                                >
                                                    {s.target! - s.score!}{s.target! - s.score! >= 20 && "!"}
                                                    
                                                </TableCell>
                                            </TableRow>
                                        )
                                    }
                                </Await>
                            </Suspense>
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}