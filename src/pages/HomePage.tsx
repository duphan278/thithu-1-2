import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { Pencil, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom';

export default function HomePage() {

    const navigate = useNavigate()

    // logic
    interface IProduct {
        id: string
        title: string
        dueDate: string
        priority: 'high' | 'medium' | 'low'
        status: boolean
    }

    const [products, setProducts] = useState<IProduct[]>([])

    useEffect(() => {
        const getAll = async () => {
            try {
                const { data } = await axios.get(`http://localhost:3000/tasks`)
                if (data) {
                    setProducts(data)
                }
            } catch (error) {
                console.log(error);

            }
        }
        getAll();
    }, [])

    const handleDelete = async (id: string) => {
        try {
            if (!id) {
                return;
            }

            if (window.confirm("Ban co chac chan muon xoa khong")) {
                await axios.delete(`http://localhost:3000/tasks/${id}`)
                setProducts((prev) => {
                    return prev.filter((item: IProduct) => {
                        return item.id != id
                    })
                })
                alert("Ban da xoa thanh cong")
            }
        } catch (error) {
            console.log(error);

        }
    }

    // đến đây


    return (
        <div className="p-6 max-w-5xl mx-auto mt-24">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">
                Danh sách công việc
            </h2>

            <div className="overflow-hidden rounded-2xl shadow-lg border border-gray-200">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="bg-gray-100 text-gray-700">
                            <th className="p-3 text-center">ID</th>
                            <th className="p-3">Tiêu đề</th>
                            <th className="p-3 text-center">Hạn hoàn thành</th>
                            <th className="p-3 text-center">Trạng thái</th>
                            <th className="p-3 text-center">Ưu tiên</th>
                            <th className="p-3 text-center">Hành động</th>
                        </tr>
                    </thead>

                    <tbody>

                        {/* hiển thị */}
                        {products.map((item: IProduct, index: number) => (
                            <tr key={item.id} className="hover:bg-gray-50 border-t">
                                <td className="p-3 text-center">{index + 1}</td>

                                <td className="p-3">{item.title}</td>

                                <td className="p-3 text-center">{item.dueDate}</td>

                                <td className="p-3 text-center">
                                    {item.status ? (
                                        <span className="px-2 py-1 rounded-lg bg-green-100 text-green-700 text-sm">
                                            Hoàn thành
                                        </span>
                                    ) : (
                                        <span className="px-2 py-1 rounded-lg bg-yellow-100 text-yellow-700 text-sm">
                                            Đang làm
                                        </span>
                                    )}
                                </td>

                                <td className="p-3 text-center">
                                    <span
                                        className={`px-2 py-1 rounded-lg text-sm
                        ${item.priority === 'high' && 'bg-red-100 text-red-700'}
                        ${item.priority === 'medium' && 'bg-yellow-100 text-yellow-700'}
                        ${item.priority === 'low' && 'bg-blue-100 text-blue-700'}
                    `}
                                    >
                                        {item.priority}
                                    </span>
                                </td>

                                <td className="p-3">
                                    <div className="flex justify-center gap-4">
                                        <button
                                            type="button"
                                            className="text-blue-600 hover:text-blue-800"
                                        >
                                            <Pencil size={18} onClick={() => navigate(`/task/edit/${item.id}`)} />
                                        </button>

                                        <button
                                            type="button"

                                            className="text-red-600 hover:text-red-800"
                                        >
                                            <Trash2 size={18} onClick={() => handleDelete(item.id)} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>
        </div>
    )
}
