import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const Register = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center">
            <div className="py-6 px-4">
                <div className="grid lg:grid-cols-2 items-center gap-6 max-w-6xl w-full">

                    <div className="border border-slate-300 rounded-lg p-6 max-w-md shadow-[0_2px_22px_-4px_rgba(93,96,127,0.2)] max-lg:mx-auto">
                        <form className="space-y-6">
                            <div className="mb-12">
                                <h1 className="text-slate-900 text-3xl font-semibold">
                                    Đăng ký
                                </h1>
                            </div>

                            {/* Email */}
                            <div>
                                <label className="text-sm font-medium mb-2 block">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    placeholder="Enter email"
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

                            {/* Checkbox */}
                            <div className="flex items-center gap-2">
                                <input type="checkbox" className="h-4 w-4" />
                                <span className="text-sm">Remember me</span>
                            </div>

                            <button
                                type="button"
                                className="w-full py-2.5 rounded-lg text-white bg-blue-600 hover:bg-blue-700"
                            >
                                Register
                            </button>

                            <p className="text-sm text-center text-slate-600">
                                Already have an account?
                                <span className="text-blue-600 ml-1 cursor-pointer">
                                    Login
                                </span>
                            </p>
                        </form>
                    </div>

                    <div className="max-lg:mt-8">
                        <img
                            src="https://readymadeui.com/login-image.webp"
                            className="w-full"
                            alt="register img"
                        />
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Register
