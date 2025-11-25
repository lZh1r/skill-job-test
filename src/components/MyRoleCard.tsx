import { useRouteLoaderData } from "react-router";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "./ui/select";
import { useState } from "react";
import type { LocalStorageEntry } from "@/types";

const roles = [
    "Junior Frontend",
    "Junior Backend",
    "Junior DevOps",
    "Junior ML"
];

export default function MyRoleCard() {
    
    const userData = useRouteLoaderData<LocalStorageEntry>("root");
    const [role, setRole] = useState(userData?.role);
    
    function updateUserRole() {
        localStorage.setItem("mock-app", JSON.stringify({
            ...userData,
            role: role
        }));
    }
    
    return (
        <Card>
            <CardHeader>
                <CardTitle>My Role</CardTitle>
                <CardDescription>Who do you want to be?</CardDescription>
            </CardHeader>
            <CardContent>
                <Select value={role} onValueChange={setRole}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select your role"/>
                    </SelectTrigger>
                    <SelectContent>
                        {
                            roles.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)
                        }
                    </SelectContent>
                </Select>
            </CardContent>
            <CardFooter className="mt-auto">
                <Button onClick={updateUserRole}>
                    Save
                </Button>
            </CardFooter>
        </Card>
    );
}