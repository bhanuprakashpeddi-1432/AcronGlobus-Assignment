import React from 'react';
import { Download, Plus } from 'lucide-react';

const HeroSection = () => {
    return (
        <section className="mb-6 md:mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                {/* Greeting */}
                <div>
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary mb-2">Hi, Tika 👋</h2>
                    <p className="text-sm md:text-base text-text-secondary">Welcome back! Here's what's happening with your projects today.</p>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 md:gap-4">
                    {/* Download Button */}
                    <button className="px-4 md:px-6 py-2 md:py-3 rounded-lg border-2 border-gray-700 text-text-primary font-medium hover:border-accent-blue hover:text-accent-blue transition-all duration-200 flex items-center gap-2 text-sm md:text-base">
                        <Download size={18} />
                        <span className="hidden sm:inline">Download</span>
                    </button>

                    {/* Add Dashlist Button */}
                    <button className="px-4 md:px-6 py-2 md:py-3 rounded-lg bg-accent-blue text-white font-medium hover:bg-blue-600 transition-all duration-200 flex items-center gap-2 btn-primary shadow-lg shadow-accent-blue/30 text-sm md:text-base">
                        <Plus size={18} />
                        <span className="hidden sm:inline">Add dashlist</span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
