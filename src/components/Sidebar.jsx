import React from 'react';
import {
    Home,
    User,
    FileText,
    DollarSign,
    BarChart3,
    MessageSquare,
    Calendar,
    Image,
    Settings,
    LogOut
} from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { icon: Home, label: 'Home', active: true },
        { icon: User, label: 'Profile' },
        { icon: FileText, label: 'Documents' },
        { icon: DollarSign, label: 'Finance' },
        { icon: BarChart3, label: 'Charts' },
        { icon: MessageSquare, label: 'Messages' },
        { icon: Calendar, label: 'Calendar' },
        { icon: Image, label: 'Media' },
        { icon: Settings, label: 'Settings' },
    ];

    return (
        <aside className="w-20 bg-dark-secondary flex flex-col items-center py-6 border-r border-gray-800">
            {/* Logo */}
            <div className="mb-8">
                <div className="w-10 h-10 bg-accent-blue rounded-lg flex items-center justify-center">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2L4 7V12C4 16.5 7.5 20.5 12 22C16.5 20.5 20 16.5 20 12V7L12 2Z" fill="white" />
                        <path d="M12 2L8 4.5V9C8 11.5 9.5 13.5 12 14.5C14.5 13.5 16 11.5 16 9V4.5L12 2Z" fill="#4B7BFF" />
                    </svg>
                </div>
            </div>

            {/* Navigation Items */}
            <nav className="flex-1 flex flex-col gap-4">
                {navItems.map((item, index) => (
                    <button
                        key={index}
                        className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-200 ${item.active
                                ? 'bg-accent-blue text-white shadow-lg shadow-accent-blue/30'
                                : 'text-text-secondary hover:bg-dark-card hover:text-white'
                            }`}
                        title={item.label}
                    >
                        <item.icon size={20} />
                    </button>
                ))}
            </nav>

            {/* Logout Button */}
            <button
                className="w-12 h-12 rounded-lg flex items-center justify-center text-text-secondary hover:bg-red-500/10 hover:text-red-500 transition-all duration-200"
                title="Logout"
            >
                <LogOut size={20} />
            </button>
        </aside>
    );
};

export default Sidebar;
