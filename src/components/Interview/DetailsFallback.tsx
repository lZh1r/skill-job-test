import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";

export default function DetailsFallback() {
    return (
        <Card className="w-full max-w-md">
            <CardHeader>
                <CardTitle className="flex space-x-2">
                    <div className="w-1/2 bg-neutral-600 animate-pulse p-5 rounded-2xl"/>
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                    <div className="w-1/3 bg-neutral-600 animate-pulse p-3 rounded-2xl"/>
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
                <p>Involved skills:</p>
                {
                    Array.from({ length: 3 }, (_, i) => (
                        <div key={i} className="w-full rounded-2xl bg-neutral-600 animate-pulse p-10" />
                    ))
                }
            </CardContent>
        </Card>
    );
}