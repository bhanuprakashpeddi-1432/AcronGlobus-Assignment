import React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import MetricCards from './components/MetricCards';
import Charts from './components/Charts';
import BottomSection from './components/BottomSection';
import RevenueAnalytics from './components/RevenueAnalytics';

function App() {
    return (
        <div className="flex min-h-screen bg-dark-primary">
            {/* Sidebar - Hidden on mobile */}
            <div className="hidden md:block">
                <Sidebar />
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                {/* Header */}
                <Header />

                {/* Main Dashboard Content */}
                <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">
                    {/* Revenue Analytics Section - Based on Reference Image */}
                    <RevenueAnalytics />

                    {/* Hero Section */}
                    <HeroSection />

                    {/* Metric Cards */}
                    <MetricCards />

                    {/* Charts Section */}
                    <Charts />

                    {/* Bottom Section - Invoice Table & Activity Feed */}
                    <BottomSection />
                </main>
            </div>
        </div>
    );
}

export default App;
