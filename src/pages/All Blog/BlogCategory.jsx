import React from "react";
import { Code, Brain, Smartphone, Shield, Globe } from "lucide-react";
import useTheme from "../../Custom Hooks/useTheme";
import { useNavigate } from "react-router";

const categories = [
    { id: 1, name: "Web Development", icon: <Code size={28} />, desc: "Latest frameworks, tips & tricks for modern web dev." },
    { id: 2, name: "Career & Freelancing", icon: <Brain size={28} />, desc: "AI trends, ML models & real-world applications." },
    { id: 3, name: "Tech Tips & Tutorials", icon: <Smartphone size={28} />, desc: "App development, mobile OS updates & insights." },
    { id: 4, name: "Cybersecurity", icon: <Shield size={28} />, desc: "Protect your data and understand security practices." },
    { id: 5, name: "Tech News", icon: <Globe size={28} />, desc: "Daily updates and innovations from the tech world." },
];

const BlogCategories = () => {
    const { theme } = useTheme();
    const navigate = useNavigate();
    return (
        <section className="my-10 md:my-20">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold mb-8">Explore by <span className="text-primary-color">Category</span></h2>
                <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                    {categories.map((cat) => (
                        <div
                            key={cat.id}
                            onClick={()=> navigate(`/allBlogs` , {state:{'type': `${cat.name}`}})}
                            className={`transition rounded-2xl p-6 cursor-pointer hover:-translate-y-1 border
                                ${theme === "dark"
                                    ? "bg-gray-900 border-gray-700 shadow-md hover:shadow-lg ring-1 ring-gray-800 hover:ring-indigo-500"
                                    : "bg-white border-gray-100 shadow-lg hover:shadow-xl"}
                                `}
                        >
                            <div className="flex justify-center text-primary-color mb-4">{cat.icon}</div>
                            <h3 className="text-lg font-semibold mb-2 ">{cat.name}</h3>
                            <p className="text-sm ">{cat.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BlogCategories;
