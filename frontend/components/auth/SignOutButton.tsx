'use client';
import { GoSignOut } from "react-icons/go";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function SignOutButton() {
    const { data: session } = useSession();
    const router = useRouter();
    const handleClick = () => {
        if (session?.user?.email) {
            signOut();
        } else {
            router.push('/login');
        }
    }
    return (
        <div className="cursor-pointer flex items-center gap-3">
            <button onClick={handleClick} className="flex items-center gap-2 px-2 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                <GoSignOut />
                {session?.user?.email ? 'Signout' : 'Login'}
            </button>
        </div>
    )
}