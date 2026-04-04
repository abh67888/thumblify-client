import { useState } from 'react';
import { motion } from 'framer-motion';
import { SparklesIcon, RefreshCwIcon, DownloadIcon, CopyIcon, CheckIcon } from 'lucide-react';
import axios from "axios";
import { API_URL } from "../config/api";


export default function GeneratePage() {
    const [formData, setFormData] = useState({
        title: '',
        aspectRatio: '16:9',
        style: 'Bold & Graphic',
        colorScheme: 'Ocean',
        additionalPrompts: ''
    });
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedThumbnail, setGeneratedThumbnail] = useState(null);
    const [copied, setCopied] = useState(false);

    const aspectRatios = [
        { id: '16:9', label: '16:9', icon: '📺' },
        { id: '1:1', label: '1:1', icon: '⬜' },
        { id: '9:16', label: '9:16', icon: '📱' },
    ];

    const styles = [
        { id: 'Bold & Graphic', label: 'Bold & Graphic', description: 'High contrast, bold typography, striking visuals' },
        { id: 'Minimal', label: 'Minimal', description: 'Clean, simple, elegant design with white space' },
        { id: 'Vibrant', label: 'Vibrant', description: 'Bright colors, energetic, eye-catching gradients' },
        { id: 'Professional', label: 'Professional', description: 'Corporate, clean, trustworthy aesthetic' },
        { id: 'Artistic', label: 'Artistic', description: 'Creative, hand-drawn, artistic elements' },
        { id: 'Modern', label: 'Modern', description: 'Contemporary design with sleek interfaces' },
    ];

    const colorSchemes = [
        { id: 'Ocean', label: 'Ocean', colors: ['#0066CC', '#00CCFF', '#66FFFF'] },
        { id: 'Sunset', label: 'Sunset', colors: ['#FF6B6B', '#FFA726', '#FFD166'] },
        { id: 'Forest', label: 'Forest', colors: ['#2E7D32', '#66BB6A', '#A5D6A7'] },
        { id: 'Royal', label: 'Royal', colors: ['#6A1B9A', '#9C27B0', '#CE93D8'] },
        { id: 'Fire', label: 'Fire', colors: ['#FF5722', '#FF9800', '#FFCC80'] },
        { id: 'Neon', label: 'Neon', colors: ['#00E5FF', '#76FF03', '#F50057'] },
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleGenerate = async (e) => {
        e.preventDefault();

        const token = localStorage.getItem("token");
        if (!token) {
            alert("Please log in first to generate a thumbnail. Your session has expired or you haven't logged in.");
            return;
        }

        setIsGenerating(true);

        try {
            const prompt = `
YouTube thumbnail design:
Title: ${formData.title}
Style: ${formData.style}
Colors: ${formData.colorScheme}
Extra details: ${formData.additionalPrompts}
High contrast, bold, clickable thumbnail.
`;

            const response = await axios.post(
                `${API_URL}/thumbnail/generate`,
                { 
                    prompt,
                    title: formData.title,
                    aspectRatio: formData.aspectRatio,
                    style: formData.style,
                    colorScheme: formData.colorScheme,
                    additionalPrompts: formData.additionalPrompts
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setGeneratedThumbnail({
                id: Date.now(),
                url: response.data.image,
                prompt: formData.title,
            });

        } catch (error) {
            console.log(error);
            if (error.response && error.response.status === 401) {
                alert("Your session has expired. Please log in again.");
                localStorage.removeItem("token");
            } else {
                alert("AI generation failed. Please try again.");
            }
        }

        setIsGenerating(false);
    };

    const handleCopyPrompt = () => {
        const prompt = `Generate a ${formData.aspectRatio} thumbnail with ${formData.style} style using ${formData.colorScheme} color scheme. Title: ${formData.title}. Additional details: ${formData.additionalPrompts}`;
        navigator.clipboard.writeText(prompt);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDownload = () => {
        // Simulate download
        const link = document.createElement('a');
        link.href = generatedThumbnail.url;
        link.download = `thumbnail-${Date.now()}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // Function to get aspect ratio style
    const getAspectRatioStyle = () => {
        switch (formData.aspectRatio) {
            case '16:9':
                return { aspectRatio: '16/9' };
            case '1:1':
                return { aspectRatio: '1' };
            case '9:16':
                return { aspectRatio: '9/16' };
            default:
                return { aspectRatio: '16/9' };
        }
    };



    return (
        <div className="min-h-screen">
            {/* Background Effects */}
            <div className="fixed inset-0 overflow-hidden -z-20 pointer-events-none">
                <div className="absolute rounded-full top-20 left-1/4 -translate-x-1/2 size-130 bg-[#D10A8A] blur-[100px] opacity-30" />
                <div className="absolute rounded-full bottom-1/4 right-1/4 -translate-x-1/2 size-130 bg-[#2E08CF] blur-[100px] opacity-30" />
                <div className="absolute rounded-full top-1/2 left-1/2 -translate-x-1/2 size-130 bg-[#F26A06] blur-[100px] opacity-20" />
            </div>

            <div className="max-w-6xl mx-auto px-4 py-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        Create Your Thumbnail
                    </h1>
                    <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                        Describe your vision and let AI bring it to life
                    </p>
                </motion.div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left Panel - Form */}
                    <motion.div
                        className="lg:w-2/3"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <div className="glass rounded-2xl p-6 md:p-8">
                            <form onSubmit={handleGenerate} className="space-y-8">
                                {/* Title Input */}
                                <div>
                                    <label className="block text-lg font-semibold mb-3">
                                        Title or Topic
                                    </label>
                                    <div className="relative">
                                        <textarea
                                            name="title"
                                            value={formData.title}
                                            onChange={handleChange}
                                            maxLength={100}
                                            rows={3}
                                            className="w-full glass pl-4 pr-12 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500/50 resize-none"
                                            placeholder="e.g., 10 Tips for Better Sleep"
                                            required
                                        />
                                        <div className="absolute bottom-3 right-3 text-sm text-gray-400">
                                            {formData.title.length}/100
                                        </div>
                                    </div>
                                </div>

                                {/* Aspect Ratio */}
                                <div>
                                    <label className="block text-lg font-semibold mb-3">
                                        Aspect Ratio
                                    </label>
                                    <div className="grid grid-cols-3 gap-3">
                                        {aspectRatios.map((ratio) => (
                                            <button
                                                key={ratio.id}
                                                type="button"
                                                onClick={() => setFormData(prev => ({ ...prev, aspectRatio: ratio.id }))}
                                                className={`relative glass p-4 rounded-xl text-center transition-all group ${formData.aspectRatio === ratio.id
                                                        ? 'ring-2 ring-pink-500 bg-pink-500/10'
                                                        : 'hover:bg-white/5'
                                                    }`}
                                            >
                                                {/* Checkbox indicator */}
                                                <div className="absolute top-3 right-3">
                                                    <div className={`size-4 rounded-full border-2 transition-all ${formData.aspectRatio === ratio.id
                                                            ? 'border-pink-500 bg-pink-500'
                                                            : 'border-white/30'
                                                        }`}>
                                                        {formData.aspectRatio === ratio.id && (
                                                            <svg className="size-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                            </svg>
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="text-2xl mb-2">{ratio.icon}</div>
                                                <span className="font-medium">{ratio.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Thumbnail Style */}
                                <div>
                                    <label className="block text-lg font-semibold mb-3">
                                        Thumbnail Style
                                    </label>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {styles.map((style) => (
                                            <button
                                                key={style.id}
                                                type="button"
                                                onClick={() => setFormData(prev => ({ ...prev, style: style.id }))}
                                                className={`relative glass p-4 rounded-xl text-left transition-all group ${formData.style === style.id
                                                        ? 'ring-2 ring-pink-500 bg-pink-500/10'
                                                        : 'hover:bg-white/5'
                                                    }`}
                                            >
                                                {/* Radio button indicator */}
                                                <div className="absolute top-4 right-4">
                                                    <div className={`size-4 rounded-full border-2 transition-all ${formData.style === style.id
                                                            ? 'border-pink-500 bg-pink-500'
                                                            : 'border-white/30'
                                                        }`}>
                                                        {formData.style === style.id && (
                                                            <div className="size-2 rounded-full bg-white mx-auto mt-0.5"></div>
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="font-medium mb-1">{style.label}</div>
                                                <div className="text-sm text-gray-300">{style.description}</div>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Color Scheme */}
                                <div>
                                    <label className="block text-lg font-semibold mb-3">
                                        Color Scheme
                                        {formData.colorScheme && (
                                            <span className="ml-2 text-sm font-normal text-pink-400">
                                                Selected: {formData.colorScheme}
                                            </span>
                                        )}
                                    </label>
                                    <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                                        {colorSchemes.map((scheme) => (
                                            <button
                                                key={scheme.id}
                                                type="button"
                                                onClick={() => setFormData(prev => ({ ...prev, colorScheme: scheme.id }))}
                                                className={`relative flex flex-col items-center p-4 rounded-xl transition-all group ${formData.colorScheme === scheme.id
                                                        ? 'ring-2 ring-pink-500 bg-pink-500/10'
                                                        : 'glass hover:bg-white/5'
                                                    }`}
                                            >
                                                {/* Check indicator */}
                                                {formData.colorScheme === scheme.id && (
                                                    <div className="absolute -top-1 -right-1">
                                                        <div className="size-5 rounded-full bg-pink-500 flex items-center justify-center">
                                                            <svg className="size-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                            </svg>
                                                        </div>
                                                    </div>
                                                )}

                                                <div className="flex gap-1 mb-2">
                                                    {scheme.colors.map((color, i) => (
                                                        <div
                                                            key={i}
                                                            className="w-4 h-4 rounded-full"
                                                            style={{ backgroundColor: color }}
                                                        />
                                                    ))}
                                                </div>
                                                <span className={`text-sm font-medium ${formData.colorScheme === scheme.id ? 'text-pink-300' : ''
                                                    }`}>
                                                    {scheme.label}
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Additional Prompts */}
                                <div>
                                    <label className="block text-lg font-semibold mb-3">
                                        Additional Prompts (optional)
                                    </label>
                                    <textarea
                                        name="additionalPrompts"
                                        value={formData.additionalPrompts}
                                        onChange={handleChange}
                                        rows={4}
                                        className="w-full glass p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500/50 resize-none"
                                        placeholder="Add any specific details, mood, elements, or text you want to include..."
                                    />
                                </div>

                                {/* Generate Button */}
                                <button
                                    type="submit"
                                    disabled={isGenerating || !formData.title}
                                    className={`w-full py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-3 transition-all ${isGenerating || !formData.title
                                            ? 'bg-pink-700/50 cursor-not-allowed'
                                            : 'bg-pink-600 hover:bg-pink-700 active:scale-[0.98]'
                                        }`}
                                >
                                    {isGenerating ? (
                                        <>
                                            <RefreshCwIcon className="size-5 animate-spin" />
                                            Generating...
                                        </>
                                    ) : (
                                        <>
                                            <SparklesIcon className="size-5" />
                                            Generate Thumbnail
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </motion.div>

                    {/* Right Panel - Preview */}
                    <motion.div
                        className="lg:w-1/3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="sticky top-24">
                            <div className="glass rounded-2xl p-6 md:p-8 mb-6">
                                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                                    <SparklesIcon className="size-5" />
                                    Preview
                                </h2>

                                {/* Preview Container - DYNAMIC ASPECT RATIO */}
                                <div className="mb-6">
                                    {generatedThumbnail ? (
                                        <div className="space-y-4">
                                            {/* Generated Thumbnail Preview */}
                                            <div
                                                className="relative overflow-hidden rounded-xl glass border-2 border-white/20"
                                                style={getAspectRatioStyle()}
                                            >
                                                <img
                                                    src={generatedThumbnail.url}
                                                    alt="Generated thumbnail"
                                                    className="w-full h-full object-cover"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                                                    <div className="text-white">
                                                        <h3 className="font-bold text-lg">{formData.title}</h3>
                                                        <p className="text-sm opacity-90">{formData.style} • {formData.colorScheme}</p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Actions */}
                                            <div className="flex gap-3">
                                                <button
                                                    onClick={handleDownload}
                                                    className="flex-1 glass py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-white/10 transition"
                                                >
                                                    <DownloadIcon className="size-4" />
                                                    Download
                                                </button>
                                                <button
                                                    onClick={handleCopyPrompt}
                                                    className="flex-1 glass py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-white/10 transition"
                                                >
                                                    {copied ? (
                                                        <CheckIcon className="size-4" />
                                                    ) : (
                                                        <CopyIcon className="size-4" />
                                                    )}
                                                    {copied ? 'Copied!' : 'Copy Prompt'}
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        // Empty Preview - DYNAMIC ASPECT RATIO
                                        <div
                                            className="rounded-xl glass border-2 border-dashed border-white/20 flex flex-col items-center justify-center p-8 text-center"
                                            style={getAspectRatioStyle()}
                                        >
                                            <div className="size-16 rounded-full glass flex items-center justify-center mb-4">
                                                <SparklesIcon className="size-8 text-gray-400" />
                                            </div>
                                            <h3 className="font-semibold mb-2">Generate your first thumbnail</h3>
                                            <p className="text-sm text-gray-300">Fill out the form and click Generate</p>
                                        </div>
                                    )}
                                </div>

                                {/* Generation Details */}
                                {generatedThumbnail && (
                                    <div className="space-y-4">
                                        <div className="glass rounded-lg p-4">
                                            <h4 className="font-medium mb-2">Generation Details</h4>
                                            <div className="space-y-2 text-sm">
                                                <div className="flex justify-between">
                                                    <span className="text-gray-300">Style:</span>
                                                    <span>{formData.style}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-gray-300">Aspect Ratio:</span>
                                                    <span>{formData.aspectRatio}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-gray-300">Colors:</span>
                                                    <span>{formData.colorScheme}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-gray-300">Generated:</span>
                                                    <span>Just now</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Tips Section */}
                            <div className="glass rounded-2xl p-6">
                                <h3 className="font-semibold mb-4">💡 Tips for Better Results</h3>
                                <ul className="space-y-3 text-sm text-gray-300">
                                    <li className="flex items-start gap-2">
                                        <span className="text-pink-400">•</span>
                                        Be specific with your title and descriptions
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-pink-400">•</span>
                                        Use action words to make thumbnails more engaging
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-pink-400">•</span>
                                        Experiment with different color schemes for impact
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-pink-400">•</span>
                                        16:9 works best for YouTube, 1:1 for Instagram
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}




