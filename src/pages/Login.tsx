import { mockAuth } from "@/api/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { AuthData, LocalStorageEntry } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { Lock, User } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import z from "zod";

const formSchema = z.object({
    email: z.email(),
    password: z.string().min(1, {message: "Invalid password"})
});

export default function Login() {

    const [inProgress, setInProgress] = useState(false);
    const navigate = useNavigate();
    
    const form = useForm<AuthData>({
        resolver: zodResolver(formSchema)
    });
    
    async function handleSubmit(values: AuthData) {
        setInProgress(true);
        const success = await mockAuth(values);
        console.log(success);
        if (success) {
            const userData: LocalStorageEntry = {
                authorized: true,
                email: values.email,
                role: undefined
            };
            localStorage.setItem("mock-app", JSON.stringify(userData));
            navigate("/");
        } else {
            form.control.setError("root", {message: "Incorrect email or password provided"});
        }
        setInProgress(false);
    }
    
    return (
        <div className="h-screen w-full flex justify-center items-center">
            <form className="mx-auto flex flex-col space-y-2 p-4" onSubmit={form.handleSubmit(handleSubmit)}>
                <div className="flex space-x-2 items-center">
                    <label htmlFor="email"><User/></label>
                    <Input {...form.register("email")} placeholder="Email"/>
                </div>
                <p className="text-destructive">{form.formState.errors.email?.message}</p>
                <div className="flex space-x-2 items-center">
                    <label htmlFor="password"><Lock/></label>
                    <Input {...form.register("password")} type="password" placeholder="Password"/>
                </div>
                <p className="text-destructive">{form.formState.errors.password?.message}</p>
                <p className="text-destructive">{form.formState.errors.root?.message}</p>
                <Button disabled={inProgress} className={`${inProgress && "animate-pulse"}`}>
                    Login
                </Button>
            </form>
        </div>
    );
}