import React, { useEffect } from "react"
import { useForm } from "react-hook-form"
import { useNavigate, useParams } from "react-router-dom"
import axios from "axios"
import toast from "react-hot-toast"

interface TaskEdit {
  title: string
  dueDate: string
  priority: "high" | "medium" | "low"
  status: boolean
}

// them reset 
function Edit() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TaskEdit>()

  const navigate = useNavigate()


  // thêm params
  const { id } = useParams()
  // copy từ home page sang và sửa setProducts thành reset
  useEffect(() => {

    const getAll = async () => {
      try {
        const { data } = await axios.get(`http://localhost:3000/tasks/${id}`)
        reset(data)
      } catch (error) {
        toast.error("Không lấy được dữ liệu")
      }
    }
    getAll()
  }, [])

  // sửa put và thêm id
  const onSubmit = async (data: TaskEdit) => {
    try {
      const res = await axios.put(`http://localhost:3000/tasks/${id}`, data)

      if (res.status === 200) {
        alert("them moi thanh cong")
        navigate("/")
      }
    } catch (error) {
      alert("Cập nhật thất bại")
    }
  }

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white rounded-lg shadow p-6">
      <h1 className="text-2xl font-semibold mb-6 text-gray-700">
        Sửa công việc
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
            {...register("title", {
              required: "Không được để trống",
            })}
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">
              {errors.title.message}
            </p>
          )}
        </div>

        {/* Due Date */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-600">
            Hạn hoàn thành
          </label>
          <input
            type="date"
            className="w-full border rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500"
            {...register("dueDate", {
              required: "Không được để trống",
            })}
          />
          {errors.dueDate && (
            <p className="text-red-500 text-sm mt-1">
              {errors.dueDate.message}
            </p>
          )}
        </div>

        {/* Priority */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-600">
            Độ ưu tiên
          </label>
          <select
            className="w-full border rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500"
            {...register("priority", {
              required: "Không được để trống",
            })}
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
            {...register("status", {
              setValueAs: (v) => v === "true",
            })}
          >
            <option value="false">Chưa hoàn thành</option>
            <option value="true">Đã hoàn thành</option>
          </select>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/")}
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

export default Edit
