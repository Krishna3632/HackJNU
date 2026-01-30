import LoginPage from "@/components/auth/login";
import { Metadata } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
    title: "Login - " + process.env.NEXT_PUBLIC_APP_NAME,
    description: "Login to " + process.env.NEXT_PUBLIC_APP_NAME,
};

export default async function Page() {
    const session = await getServerSession(authOptions);
    
    if (session) {
        redirect("/dashboard");
    }
    
    return (
        // <EarlyAccessGate>
            <LoginPage />
        // </EarlyAccessGate>
    )
}