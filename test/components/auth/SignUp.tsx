import React from 'react'
import { CreateUser } from '@/types/user';
import { registerUser } from '@/services/service';
import { useState } from 'react';
import { useRouter } from 'next/navigation';



export default function SignUp() {
    const router = useRouter();
    const [form, setForm] = useState<CreateUser>({
        name: "",
        email: "",
        password: "",
        phone_number: "",
    });
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }
    const handleRegister = async () => {
        try {

            const res = await registerUser(form);
            console.log(res);
            if (res.data.token) {
                localStorage.setItem("token", res.data.token);
                return;
            }

        } catch (error) {
            console.log("error", error);
        }
    }
    return (

        <div className="min-h-screen flex flex-col overflow-x-hidden">

            <div className='grid grid-cols-2 bg-blue-900 items-start gap-8 p-3'>

                <div className="text-white text-6xl font-bold ">
                    Facebook
                </div>

                <div className='flex gap-8'>
                    <div>
                        <div className=' text-sm font-medium text-white'>
                            Email hoặc số điện thoại
                        </div>
                        <div className='mt-2'>
                            <input
                                placeholder='Email...'
                                className='text-black bg-white'
                            />
                        </div>
                    </div>

                    <div>
                        <div className=' text-sm font-medium text-white'>
                            Mật khẩu
                        </div>
                        <div className='mt-2'>
                            <input
                                placeholder='Password...'
                                className='text-black bg-white'
                            />
                        </div>
                        <div className='mt-2'>
                            <a href="#" className='text-white'>
                                Quên mật khẩu?
                            </a>
                        </div>
                    </div>

                    <div className='mt-4'>
                        <button className='rounded-md bg-blue-800 px-3 py-1.5 text-sm font-semibold text-white'>
                            Đăng nhập
                        </button>
                    </div>
                </div>

            </div>


            <div className='grid grid-cols-2 bg-gray-200 p-8 gap-8 flex-1'>

                <div className='text-black text-2xl'>
                    Facebook giúp bạn kết nối và chia sẽ với mọi người
                </div>
                <div className='w-full max-w-[476px]'>

                    <div className='text-4xl font-semibold text-black'>
                        Đăng ký
                    </div>
                    <div className='mt-4 text-black text-2xl'>
                        Luôn miễn phí
                    </div>
                    <div className='grid grid-cols-2 gap-4 mt-4'>
                        {/* <input
                            name='name'
                            placeholder='Họ'
                            className='text-black bg-white py-2  p-3'

                        /> */}
                        <input
                            placeholder='Tên'
                            onChange={handleChange}
                            value={form.name}
                            name='name'
                            className='text-black bg-white py-2  p-3'
                        />
                    </div>
                    {/* <div className='grid grid-cols-1 gap-4 mt-4 '>
                        <input
                            name='password'
                            placeholder='Email hoac dien thoai '
                            className='text-black bg-white py-2 mt-4  p-3'
                        />
                    </div> */}
                    {/* <div className='grid grid-cols-1 gap-4 mt-4'>
                        <input
                            name='phone_number'
                            placeholder='Mật khẩu mới'
                            className='text-black bg-white py-1.5 mt-4  p-3'
                        />
                    </div> */}
                    <input
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Email hoặc điện thoại"
                        className="text-black bg-white py-2 p-3 mt-4 "
                    />

                    <input
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Mật khẩu"
                        className="text-black bg-white py-2 p-3 mt-4 "
                    />

                    <input
                        name="phone_number"
                        value={form.phone_number}
                        onChange={handleChange}
                        placeholder="Số điện thoại"
                        className="text-black bg-white py-2 p-3 mt-4"
                    />
                    <div className='mt-6 text-black text-2xl'>
                        Ngày sinh
                    </div>
                    <div className='grid grid-cols-3 gap-4 mt-4'>

                        <select className='text-black bg-white py-1.5 border'>
                            <option>Ngày</option>
                            {[...Array(31)].map((_, i) => (
                                <option key={i + 1}>{i + 1}</option>
                            ))}
                        </select>

                        <select className='text-black bg-white py-1.5 border'>
                            <option>Tháng</option>
                            {[...Array(12)].map((_, i) => (
                                <option key={i + 1}>Tháng {i + 1}</option>
                            ))}
                        </select>

                        <select className='text-black bg-white py-1.5 border'>
                            <option>Năm</option>
                            {Array.from({ length: 60 }, (_, i) => {
                                const year = new Date().getFullYear() - i
                                return <option key={year}>{year}</option>
                            })}
                        </select>

                    </div>
                    <div className='mt-6 flex gap-8'>
                        <label className=' text-black text-xl'>
                            <input type="radio" name='gender' className='mr-2' />
                            Nam
                        </label>
                        <label className=' text-black text-xl'>
                            <input type="radio" name='gender' className='mr-2' />
                            Nữ
                        </label>
                    </div>

                    <div className='mt-4'>
                        <button
                            onClick={handleRegister}
                            className='rounded-md bg-blue-800 px-3 py-1.5 text-sm font-semibold text-white'>
                            Đăng ký
                        </button>
                    </div>
                </div>

            </div>

        </div>
    )
}