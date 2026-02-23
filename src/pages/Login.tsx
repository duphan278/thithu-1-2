import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const Login = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center">
            <div className="py-6 px-4">
                <div className="grid lg:grid-cols-2 items-center gap-6 max-w-6xl w-full">

                    <div className="border border-slate-300 rounded-lg p-6 max-w-md shadow-[0_2px_22px_-4px_rgba(93,96,127,0.2)] max-lg:mx-auto">
                        <form className="space-y-6">
                            <div className="mb-12">
                                <h1 className="text-slate-900 text-3xl font-semibold">
                                    Đăng Nhập
                                </h1>
                            </div>

                            {/* Username */}
                            <div>
                                <label className="text-sm font-medium mb-2 block">
                                    User name
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter user name"
                                    className="w-full border border-slate-300 px-4 py-3 rounded-lg"
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <label className="text-sm font-medium mb-2 block">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    placeholder="Enter password"
                                    className="w-full border border-slate-300 px-4 py-3 rounded-lg"
                                />
                            </div>

                            <button
                                type="button"
                                className="w-full py-2.5 rounded-lg text-white bg-blue-600 hover:bg-blue-700"
                            >
                                Đăng Nhập
                            </button>
                        </form>
                    </div>

                    <div className="max-lg:mt-8">
                        <img
                            src="https://readymadeui.com/login-image.webp"
                            alt="login"
                            className="w-full"
                        />
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Login