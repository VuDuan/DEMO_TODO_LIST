"use client";
import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation';
import { loginUser } from '@/services/service';

export default function Account() {
    const router = useRouter();
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");

    useEffect(() => {
        console.log(email, password);
    }, [email, password]);
    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const res = await loginUser({ email, password });
            console.log(res, 'res');
            if (res.data.token) {
                localStorage.setItem("token", res.data.token);
                return;
            }
            router.push("https://www.facebook.com/?locale=vi_VN");
        } catch (error) {
            console.log(error);
        }
    };
    return (
        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md">
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
                <form className="space-y-6" onSubmit={handleLogin}>
                    <div>
                        <div className='mt-2'>
                            <input
                                placeholder='Email or phone number'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className='block w-full rounded-md bg-white/5 px-3 py-3 text-base text-black outline-1 ' />
                        </div>
                    </div>

                    <div className='mt-2'>
                        <input
                            type='password'
                            onChange={(e) => { setPassword(e.target.value) }}
                            placeholder='Password'
                            required autoComplete="current-password"
                            className='block w-full rounded-md bg-white/5 px-3 py-3 text-base text-black outline-1' />
                    </div>
                    <div className='flex items-center justify-center'>
                        <div className="text-sm">
                            <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-500 justify-center">
                                Forgot password?
                            </a>

                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="flex w-full justify-center rounded-md bg-blue-500 px-3 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-400"
                        >
                            Sign in
                        </button>
                    </div>
                    <div className='h-0.5 bg-gray-400 mt-2'></div>
                    <div>
                        <button
                            type="button"
                            onClick={() => router.push("/src/register")}
                            className="block w-4/5 mx-auto rounded-md bg-green-500 px-3 py-3 text-sm font-semibold text-white shadow-md hover:bg-green-400"
                        >
                            Create New Account
                        </button>
                    </div>
                </form>

            </div>
        </div>
    )
}