import { useForm } from "react-hook-form"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import React from "react"

interface TaskAdd {
  title: string
  dueDate: string
  priority: "high" | "medium" | "low"
  status: boolean
}

function Add() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskAdd>()

  const navigate = useNavigate()

  const onSubmit = async (data: TaskAdd) => {
    try {
      const res = await axios.post("http://localhost:3000/tasks", data)

      if (res.status === 201) {
        alert("Thêm mới thành công")
        navigate("/")
      }
    } catch (error) {
      alert("Kết nối thất bại")
    }
  }

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white rounded-lg shadow p-6">
      <h1 className="text-2xl font-semibold mb-6 text-gray-700">
        Thêm công việc mới
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Title */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-600">
            Tiêu đề
          </label>
          <input
            type="text"
            className="w-full border rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500"
            {...register("title", { required: "Không được để trống" })}
          />
          {errors.title && <div className="text-red-500 text-sm mt-1">{errors.title.message}</div>}
        </div>

        {/* Due Date */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-600">
            Hạn hoàn thành
          </label>
          <input
            type="date"
            className="w-full border rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500"
            {...register("dueDate", { required: "Không được để trống" })}
          />
          {errors.title && <div className="text-red-500">{errors.title.message}</div>}
        </div>

        {/* Priority */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-600">
            Độ ưu tiên
          </label>
          <select
            className="w-full border rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500"
            {...register("priority", { required: "Khong duoc de trong" })}
          >
            <option value="high">Cao</option>
            <option value="medium">Trung bình</option>
            <option value="low">Thấp</option>
          </select>
        </div>

        {/* Status */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-600">
            Trạng thái
          </label>
          <select
            className="w-full border rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500"
            {...register("status", { required: "Khong duoc de trong" })}
          >
            <option value="false">Chưa hoàn thành</option>
            <option value="true">Đã hoàn thành</option>
          </select>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <button
            type="reset"
            className="px-5 py-2 rounded-md border text-gray-600 hover:bg-gray-100"
          >
            Hủy
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
          >
            Lưu
          </button>
        </div>
      </form>
    </div>
  )
}

export default Add
