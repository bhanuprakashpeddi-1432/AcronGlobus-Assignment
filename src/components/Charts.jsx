import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Charts = () => {
    // Sales data for bar chart
    const salesData = [
        { day: 'Mon', sales: 45000 },
        { day: 'Tue', sales: 52000 },
        { day: 'Wed', sales: 48000 },
        { day: 'Thu', sales: 76034 },
        { day: 'Fri', sales: 61000 },
        { day: 'Sat', sales: 55000 },
        { day: 'Sun', sales: 43000 },
    ];

    // Earnings data for pie chart
    const earningsData = [
        { name: 'Earnings', value: 88 },
        { name: 'Remaining', value: 12 },
    ];

    const COLORS = ['#4B7BFF', '#FFD700'];

    // Custom tooltip for bar chart
    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-dark-secondary border border-gray-700 rounded-lg p-3 shadow-xl">
                    <p className="text-text-primary font-semibold">
                        ${payload[0].value.toLocaleString()}.00
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Overall Sales Chart */}
            <div className="lg:col-span-2 bg-dark-secondary rounded-card p-6 border border-gray-800 card-hover">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-text-primary">Overall Sales</h3>
                    <select className="bg-dark-card border border-gray-700 rounded-lg px-4 py-2 text-text-secondary text-sm focus:outline-none focus:border-accent-blue">
                        <option>This Week</option>
                        <option>This Month</option>
                        <option>This Year</option>
                    </select>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={salesData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#2A2F3E" />
                        <XAxis
                            dataKey="day"
                            stroke="#A0AEC0"
                            tick={{ fill: '#A0AEC0' }}
                            axisLine={{ stroke: '#2A2F3E' }}
                        />
                        <YAxis
                            stroke="#A0AEC0"
                            tick={{ fill: '#A0AEC0' }}
                            axisLine={{ stroke: '#2A2F3E' }}
                            tickFormatter={(value) => `$${value / 1000}k`}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(75, 123, 255, 0.1)' }} />
                        <Bar
                            dataKey="sales"
                            fill="#4B7BFF"
                            radius={[8, 8, 0, 0]}
                            activeBar={{ fill: '#5B8BFF' }}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Total Earning Pie Chart */}
            <div className="bg-dark-secondary rounded-card p-6 border border-gray-800 card-hover">
                <h3 className="text-xl font-bold text-text-primary mb-6">Total Earning</h3>
                <div className="flex flex-col items-center justify-center">
                    <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                            <Pie
                                data={earningsData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {earningsData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="text-center mt-4">
                        <p className="text-4xl font-bold text-text-primary mb-2">88%</p>
                        <p className="text-text-secondary">Earnings</p>
                    </div>
                    <div className="w-full mt-6 space-y-3">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-accent-blue"></div>
                                <span className="text-sm text-text-secondary">Total Earnings</span>
                            </div>
                            <span className="text-sm font-semibold text-text-primary">$76,034</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-accent-yellow"></div>
                                <span className="text-sm text-text-secondary">Remaining</span>
                            </div>
                            <span className="text-sm font-semibold text-text-primary">$10,456</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Charts;
