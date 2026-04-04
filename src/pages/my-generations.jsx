import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_URL } from '../config/api';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeftIcon, DownloadIcon, SparklesIcon, Loader2 } from 'lucide-react';

export default function MyGenerationsPage() {
    const [generations, setGenerations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchGenerations = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                setError('Please log in to view your generations.');
                setLoading(false);
                return;
            }

            try {
                const response = await axios.get(`${API_URL}/thumbnail/my-generations`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                setGenerations(response.data);
            } catch (err) {
                console.error('Error fetching generations:', err);
                if (err.response?.status === 401) {
                    setError('Session expired. Please log in again.');
                    localStorage.removeItem('token');
                } else {
                    setError('Failed to load generations. Please try again.');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchGenerations();
    }, []);

    const handleDownload = (url, index) => {
        const link = document.createElement('a');
        link.href = url;
        link.download = `thumbnail-${index + 1}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const getAspectRatioStyle = (ratio) => {
        switch(ratio) {
            case '16:9': return { aspectRatio: '16/9' };
            case '1:1': return { aspectRatio: '1' };
            case '9:16': return { aspectRatio: '9/16' };
            default: return { aspectRatio: '16/9' };
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="size-10 animate-spin text-pink-500" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center px-4">
                <div className="glass rounded-3xl p-8 md:p-12 text-center max-w-lg">
                    <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
                    <p className="text-gray-300 mb-8">{error}</p>
                    <Link to="/login" className="px-6 py-3 bg-pink-600 hover:bg-pink-700 transition rounded-full font-medium inline-flex items-center gap-2">
                        Log In Now
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-12 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
            <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-8 transition">
                <ArrowLeftIcon className="size-4" />
                Back to Home
            </Link>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12"
            >
                <h1 className="text-4xl md:text-5xl font-bold flex items-center gap-4 mb-4">
                    My Generations <SparklesIcon className="text-pink-500" />
                </h1>
                <p className="text-gray-400 text-lg">
                    A gallery of all the amazing thumbnails you've created.
                </p>
            </motion.div>

            {generations.length === 0 ? (
                <div className="glass rounded-3xl p-12 text-center flex flex-col items-center border border-white/10">
                    <SparklesIcon className="size-16 text-gray-500 mb-6" />
                    <h3 className="text-2xl font-bold mb-3">No Generations Yet</h3>
                    <p className="text-gray-400 mb-6 max-w-md mx-auto">
                        You haven't generated any thumbnails yet. Let's create something awesome!
                    </p>
                    <Link to="/generate" className="px-8 py-3 bg-pink-600 hover:bg-pink-700 transition rounded-full font-medium">
                        Create Thumbnail
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {generations.map((gen, idx) => (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.05 }}
                            key={gen._id} 
                            className="glass rounded-2xl overflow-hidden group border border-white/10 relative flex flex-col"
                        >
                            <div className="bg-black/50 overflow-hidden relative" style={getAspectRatioStyle(gen.aspectRatio)}>
                                <img 
                                    src={gen.imageUrl} 
                                    alt={gen.title} 
                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                />
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center backdrop-blur-sm">
                                    <button 
                                        onClick={() => handleDownload(gen.imageUrl, idx)}
                                        className="size-12 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white backdrop-blur-md transition transform hover:scale-110"
                                    >
                                        <DownloadIcon className="size-6" />
                                    </button>
                                </div>
                            </div>
                            <div className="p-5 p-6 flex-1 flex flex-col justify-between">
                                <div>
                                    <h3 className="font-bold text-xl mb-2 line-clamp-1">{gen.title}</h3>
                                    <p className="text-sm text-gray-400 mb-4 line-clamp-2" title={gen.prompt}>
                                        {gen.prompt}
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-2 text-xs text-pink-300 font-medium mt-auto">
                                    <span className="bg-pink-500/20 px-2 py-1 rounded border border-pink-500/30">{gen.aspectRatio}</span>
                                    <span className="bg-pink-500/20 px-2 py-1 rounded border border-pink-500/30">{gen.style}</span>
                                    <span className="bg-pink-500/20 px-2 py-1 rounded border border-pink-500/30">{gen.colorScheme}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
