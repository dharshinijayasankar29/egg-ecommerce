import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { LogOut, Plus, Edit2, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';

const AdminDashboard = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        price: '',
        image: '',
        description: '',
        category: 'Protein Shakes'
    });

    const navigate = useNavigate();
    const token = localStorage.getItem('adminToken');

    const fetchProducts = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/products');
            setProducts(data);
        } catch (error) {
            toast.error('Failed to load products');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        navigate('/admin/login');
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const openModal = (product = null) => {
        if (product) {
            setFormData({
                name: product.name,
                price: product.price,
                image: product.image,
                description: product.description,
                category: product.category
            });
            setEditingId(product._id);
        } else {
            setFormData({ name: '', price: '', image: '', description: '', category: 'Protein Shakes' });
            setEditingId(null);
        }
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: { Authorization: `Bearer ${token}` }
            };

            if (editingId) {
                await axios.put(`http://localhost:5000/api/products/${editingId}`, formData, config);
                toast.success('Product updated successfully');
            } else {
                await axios.post('http://localhost:5000/api/products', formData, config);
                toast.success('Product created successfully');
            }
            setIsModalOpen(false);
            fetchProducts();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Action failed');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await axios.delete(`http://localhost:5000/api/products/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                toast.success('Product deleted');
                fetchProducts();
            } catch (error) {
                toast.error('Failed to delete product');
            }
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8 bg-premium-darkgray p-6 rounded-xl border border-gray-800">
                <div>
                    <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
                    <p className="text-gray-400 mt-1">Manage your premium products</p>
                </div>
                <div className="flex gap-4">
                    <Button variant="primary" onClick={() => openModal()} className="flex items-center gap-2">
                        <Plus className="w-5 h-5" /> Add Product
                    </Button>
                    <Button variant="outline" onClick={handleLogout} className="flex items-center gap-2">
                        <LogOut className="w-5 h-5" /> Logout
                    </Button>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-premium-red"></div>
                </div>
            ) : (
                <div className="bg-premium-darkgray rounded-xl border border-gray-800 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-[#1a1a1a] text-gray-300">
                                <tr>
                                    <th className="p-4 font-semibold">Product</th>
                                    <th className="p-4 font-semibold">Category</th>
                                    <th className="p-4 font-semibold">Price</th>
                                    <th className="p-4 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800">
                                {products.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="p-8 text-center text-gray-500">No products found. Add some!</td>
                                    </tr>
                                ) : (
                                    products.map((product) => (
                                        <tr key={product._id} className="hover:bg-[#151515] transition-colors">
                                            <td className="p-4 flex items-center gap-4">
                                                <img src={product.image || 'https://via.placeholder.com/50'} alt={product.name} className="w-12 h-12 rounded object-cover" />
                                                <div>
                                                    <p className="font-semibold text-white">{product.name}</p>
                                                    <p className="text-xs text-gray-500 line-clamp-1 w-48">{product.description}</p>
                                                </div>
                                            </td>
                                            <td className="p-4 text-gray-300">{product.category}</td>
                                            <td className="p-4 font-bold text-premium-red">₹{product.price}</td>
                                            <td className="p-4 text-right">
                                                <div className="flex justify-end gap-2">
                                                    <button onClick={() => openModal(product)} className="p-2 text-blue-400 hover:bg-blue-400/10 rounded transition-colors">
                                                        <Edit2 className="w-4 h-4" />
                                                    </button>
                                                    <button onClick={() => handleDelete(product._id)} className="p-2 text-red-400 hover:bg-red-400/10 rounded transition-colors">
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Modal for Add/Edit */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex justify-center items-center overflow-y-auto pt-10 pb-10">
                    <div className="bg-premium-darkgray p-8 rounded-2xl w-full max-w-2xl border border-gray-700 shadow-2xl relative">
                        <h2 className="text-2xl font-bold text-white mb-6">
                            {editingId ? 'Edit Product' : 'Add New Product'}
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-gray-400 text-sm mb-1">Product Name</label>
                                    <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full p-3 bg-black border border-gray-700 rounded focus:ring-1 focus:ring-premium-red text-white outline-none" placeholder="Whey Protein" />
                                </div>
                                <div>
                                    <label className="block text-gray-400 text-sm mb-1">Price (₹)</label>
                                    <input required type="number" name="price" value={formData.price} onChange={handleChange} className="w-full p-3 bg-black border border-gray-700 rounded focus:ring-1 focus:ring-premium-red text-white outline-none" placeholder="1999" />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-gray-400 text-sm mb-1">Category</label>
                                    <select required name="category" value={formData.category} onChange={handleChange} className="w-full p-3 bg-black border border-gray-700 rounded focus:ring-1 focus:ring-premium-red text-white outline-none appearance-none">
                                        <option value="Protein Shakes">Protein Shakes</option>
                                        <option value="Nuts">Nuts</option>
                                        <option value="Eggs">Eggs</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-400 text-sm mb-1">Image URL</label>
                                    <input required type="url" name="image" value={formData.image} onChange={handleChange} className="w-full p-3 bg-black border border-gray-700 rounded focus:ring-1 focus:ring-premium-red text-white outline-none" placeholder="https://example.com/image.jpg" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-gray-400 text-sm mb-1">Description</label>
                                <textarea required name="description" value={formData.description} onChange={handleChange} rows="4" className="w-full p-3 bg-black border border-gray-700 rounded focus:ring-1 focus:ring-premium-red text-white outline-none" placeholder="Premium quality..."></textarea>
                            </div>

                            <div className="flex justify-end gap-3 mt-8">
                                <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                                <Button type="submit" variant="primary">{editingId ? 'Update' : 'Save'} Product</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
