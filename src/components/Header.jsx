import React from 'react';
import { Moon, Bell } from 'lucide-react';

const Header = () => {
    return (
        <header className="bg-dark-primary border-b border-gray-800 px-4 md:px-6 lg:px-8 py-4 md:py-5">
            <div className="flex items-center justify-between">
                {/* Page Title */}
                <h1 className="text-xl md:text-2xl font-bold text-text-primary">Dashboard</h1>

                {/* Right Side - Dark Mode Toggle, Notifications, User Profile */}
                <div className="flex items-center gap-3 md:gap-6">
                    {/* Dark Mode Toggle */}
                    <button className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-dark-secondary flex items-center justify-center text-text-secondary hover:text-accent-blue transition-colors">
                        <Moon size={18} className="md:w-5 md:h-5" />
                    </button>

                    {/* Notifications */}
                    <button className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-dark-secondary flex items-center justify-center text-text-secondary hover:text-accent-blue transition-colors relative">
                        <Bell size={18} className="md:w-5 md:h-5" />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>

                    {/* User Profile */}
                    <div className="flex items-center gap-2 md:gap-3 pl-3 md:pl-4 border-l border-gray-800">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-semibold text-text-primary">Tika Scholastika</p>
                            <p className="text-xs text-text-secondary">Admin</p>
                        </div>
                        <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-accent-blue to-purple-500 flex items-center justify-center text-white font-semibold text-sm">
                            TS
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
