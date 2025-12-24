import React from 'react';

const RevenueAnalytics = () => {
    // Platform data
    const platforms = [
        { name: 'Dribbble', revenue: '$227,459', growth: '+3%', percentage: 30.63, color: 'from-pink-500 to-pink-600', icon: '🎨' },
        { name: 'Instagram', revenue: '$142,823', growth: '+27%', percentage: 27, color: 'from-purple-500 via-pink-500 to-orange-400', icon: '📷' },
        { name: 'Behance', revenue: '$89,935', growth: '+11%', percentage: 11, color: 'from-blue-500 to-blue-600', icon: '🎯' },
        { name: 'Google', revenue: '$37,029', growth: '+7%', percentage: 7, color: 'from-red-500 to-red-600', icon: '🔍' },
    ];

    // Sales team data
    const salesTeam = [
        { name: 'Armin A.', revenue: '$209,833', deals: 118, conversion: 0.84, winRate: '31%', trend: 29, avatar: '👨‍💼' },
        { name: 'Mikasa A.', revenue: '$156,841', deals: 103, conversion: 0.89, winRate: '39%', trend: 33, avatar: '👩‍💼', highlight: true },
        { name: 'Eren Y.', revenue: '$117,115', deals: 84, conversion: 0.79, winRate: '32%', trend: 15, avatar: '👨‍💼' },
    ];

    return (
        <div className="space-y-6 mb-8">

            {/* Header Section */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-text-primary mb-1">Revenue Report</h2>
                    <p className="text-text-secondary text-sm">Comprehensive analytics dashboard</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="px-4 py-2 text-text-secondary hover:bg-dark-card rounded-lg transition-all duration-200 text-sm">
                        Sep 1 - Nov 30, 2025
                    </button>
                    <button className="px-4 py-2 bg-dark-card border border-gray-700 rounded-lg hover:bg-dark-secondary transition-all duration-200 text-text-primary text-sm">
                        Timeframe
                    </button>
                </div>
            </div>

            {/* Main Revenue Card */}
            <div className="bg-dark-card rounded-xl shadow-lg p-6 border border-gray-800 hover:border-accent-blue/50 transition-all duration-300">
                <div className="flex items-start justify-between mb-6">
                    <div>
                        <h3 className="text-text-secondary text-sm font-medium mb-2">Revenue</h3>
                        <div className="flex items-baseline gap-3">
                            <span className="text-5xl font-bold text-text-primary">$528,976</span>
                            <span className="text-2xl text-text-secondary font-light">.82</span>
                            <span className="px-3 py-1 bg-accent-blue text-white text-sm font-semibold rounded-full">
                                +7.81%
                            </span>
                            <span className="px-3 py-1 bg-accent-blue/20 text-accent-blue text-sm font-semibold rounded-full">
                                $27,235.08
                            </span>
                        </div>
                        <p className="text-sm text-text-secondary mt-2">
                            vs prev. $501,841.73 Jun 1 - Aug 31, 2025
                        </p>
                    </div>
                </div>

                {/* Top Performers */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-dark-secondary p-5 rounded-xl border border-gray-800 hover:border-accent-blue/50 transition-all duration-200">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-text-secondary">Top sales</span>
                            <span className="text-2xl">🏆</span>
                        </div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-2xl">👨‍💼</span>
                            <span className="font-semibold text-text-primary">Mikasa</span>
                        </div>
                        <div className="text-2xl font-bold text-text-primary">72</div>
                        <div className="text-sm text-text-secondary">⭐ 5</div>
                    </div>

                    <div className="bg-gradient-to-br from-accent-blue to-blue-600 p-5 rounded-xl shadow-lg hover:shadow-accent-blue/30 transition-all duration-200 transform hover:-translate-y-1">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-blue-100">Best deal</span>
                            <span className="text-2xl">💎</span>
                        </div>
                        <div className="text-2xl font-bold text-white mb-1">$42,300</div>
                        <div className="text-sm text-blue-100">Poll Inc.</div>
                    </div>

                    <div className="bg-dark-secondary p-5 rounded-xl border border-gray-800 hover:border-accent-blue/50 transition-all duration-200">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-text-secondary">Deals</span>
                            <span className="text-2xl">📊</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="px-3 py-1 bg-accent-blue text-white text-sm font-bold rounded-full">
                                228k
                            </span>
                        </div>
                        <div className="text-sm text-green-400 mt-2">
                            ⬆ 1.2%
                        </div>
                    </div>
                </div>

                {/* Platform Performance */}
                <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-text-primary mb-4">Platform Performance</h4>
                    {platforms.map((platform, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-between p-4 bg-dark-secondary rounded-xl hover:bg-dark-primary transition-all duration-200 group border border-gray-800 hover:border-accent-blue/50"
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 bg-gradient-to-br ${platform.color} rounded-lg flex items-center justify-center text-white text-xl shadow-md group-hover:scale-110 transition-transform duration-200`}>
                                    {platform.icon}
                                </div>
                                <span className="font-semibold text-text-primary">{platform.name}</span>
                            </div>
                            <div className="flex items-center gap-6">
                                <span className="text-lg font-bold text-text-primary">{platform.revenue}</span>
                                <span className="text-sm text-green-400 font-semibold min-w-[50px]">{platform.growth}</span>
                                <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full bg-gradient-to-r ${platform.color} rounded-full transition-all duration-500`}
                                        style={{ width: `${platform.percentage}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Platform Value Card */}
            <div className="bg-gradient-to-br from-accent-blue via-blue-600 to-blue-700 rounded-xl shadow-2xl p-6 text-white hover:shadow-accent-blue/40 transition-all duration-300 transform hover:scale-[1.01]">
                <div className="flex items-start justify-between">
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold opacity-90">Platform value</h3>
                        <div className="space-y-2">
                            <div className="flex items-baseline gap-2">
                                <span className="text-sm opacity-80">Revenue</span>
                                <span className="text-3xl font-bold">$18,552</span>
                            </div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-sm opacity-80">Leads</span>
                                <span className="text-2xl font-bold">373</span>
                                <span className="text-sm opacity-70">$77,270</span>
                            </div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-sm opacity-80">Visitors</span>
                                <span className="text-2xl font-bold">16M</span>
                                <span className="text-sm opacity-70">$71,316</span>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 w-48 border border-white/20">
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="opacity-80">Revenue</span>
                                <span className="font-semibold bg-blue-700 px-2 py-0.5 rounded">$11,683</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="opacity-80">Leads</span>
                                <span className="font-semibold bg-blue-700 px-2 py-0.5 rounded">$8,001</span>
                            </div>
                            <div className="h-32 flex items-end gap-1 mt-4">
                                {[40, 60, 45, 70, 55, 80, 65, 50].map((height, i) => (
                                    <div key={i} className="flex-1 bg-white/30 rounded-t hover:bg-white/50 transition-all duration-200" style={{ height: `${height}%` }}></div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Sales Team Performance */}
            <div className="bg-dark-card rounded-xl shadow-lg p-6 border border-gray-800">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold text-text-primary">Sales Team Performance</h3>
                    <div className="flex gap-2">
                        <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 text-xs font-semibold rounded-full border border-yellow-500/30">
                            🏆 Top sales
                        </span>
                        <span className="px-3 py-1 bg-orange-500/20 text-orange-400 text-xs font-semibold rounded-full border border-orange-500/30">
                            📈 Sales streak
                        </span>
                        <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-semibold rounded-full border border-green-500/30">
                            ⭐ Top review
                        </span>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-800">
                                <th className="text-left py-4 px-4 text-sm font-semibold text-text-secondary">Name</th>
                                <th className="text-right py-4 px-4 text-sm font-semibold text-text-secondary">Revenue</th>
                                <th className="text-right py-4 px-4 text-sm font-semibold text-text-secondary">Deals</th>
                                <th className="text-right py-4 px-4 text-sm font-semibold text-text-secondary">Conversion</th>
                                <th className="text-right py-4 px-4 text-sm font-semibold text-text-secondary">Win Rate</th>
                                <th className="text-right py-4 px-4 text-sm font-semibold text-text-secondary">Trend</th>
                            </tr>
                        </thead>
                        <tbody>
                            {salesTeam.map((member, index) => (
                                <tr
                                    key={index}
                                    className={`border-b border-gray-800 hover:bg-dark-secondary transition-colors duration-150 ${member.highlight ? 'bg-accent-blue/10' : ''
                                        }`}
                                >
                                    <td className="py-4 px-4">
                                        <div className="flex items-center gap-3">
                                            <span className="text-2xl">{member.avatar}</span>
                                            <span className="font-semibold text-text-primary">{member.name}</span>
                                        </div>
                                    </td>
                                    <td className="text-right py-4 px-4">
                                        <span className="font-bold text-text-primary">{member.revenue}</span>
                                    </td>
                                    <td className="text-right py-4 px-4">
                                        <span className="px-3 py-1 bg-dark-secondary text-text-primary text-sm font-semibold rounded-full border border-gray-700">
                                            {member.deals}
                                        </span>
                                    </td>
                                    <td className="text-right py-4 px-4">
                                        <span className="text-text-primary font-medium">{member.conversion}</span>
                                    </td>
                                    <td className="text-right py-4 px-4">
                                        <span className="text-text-primary font-medium">{member.winRate}</span>
                                    </td>
                                    <td className="text-right py-4 px-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <span className={`px-3 py-1 ${member.highlight ? 'bg-accent-blue' : 'bg-green-500'
                                                } text-white text-sm font-semibold rounded-full`}>
                                                {member.trend}
                                            </span>
                                            <span className="text-xl">{member.highlight ? '🔥' : '📈'}</span>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Sales Dynamic Chart */}
                <div className="mt-6 p-5 bg-dark-secondary rounded-xl border border-gray-800">
                    <div className="flex items-center justify-between mb-4">
                        <h4 className="text-lg font-semibold text-text-primary">Sales dynamic</h4>
                        <div className="flex items-center gap-2">
                            <span className="text-2xl font-bold text-text-primary">45.3%</span>
                            <span className="text-text-secondary line-through text-sm">$71,048</span>
                            <span className="text-green-400 text-xl">↗</span>
                        </div>
                    </div>
                    <div className="h-32 flex items-end gap-2">
                        {[30, 45, 35, 60, 50, 70, 55, 65, 75, 60, 80, 70].map((height, i) => (
                            <div
                                key={i}
                                className="flex-1 bg-gradient-to-t from-accent-blue to-blue-400 rounded-t-lg hover:from-blue-500 hover:to-blue-300 transition-all duration-200 cursor-pointer"
                                style={{ height: `${height}%` }}
                            ></div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-text-secondary">
                        <span>Jan</span>
                        <span>Feb</span>
                        <span>Mar</span>
                        <span>Apr</span>
                        <span>May</span>
                        <span>Jun</span>
                    </div>
                </div>
            </div>

            {/* Work with Platforms */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-dark-card rounded-xl shadow-lg p-6 border border-gray-800 hover:border-accent-blue/50 transition-all duration-300">
                    <h4 className="text-lg font-semibold text-text-primary mb-4">Work with platforms</h4>
                    <div className="space-y-3">
                        {[
                            { name: 'Dribbble', icon: '🎨', color: 'from-pink-500 to-pink-600' },
                            { name: 'Instagram', icon: '📷', color: 'from-purple-500 via-pink-500 to-orange-400' },
                            { name: 'Google', icon: '🔍', color: 'from-blue-500 to-blue-600' },
                        ].map((platform, index) => (
                            <div key={index} className="flex items-center gap-3 p-3 bg-dark-secondary rounded-lg hover:bg-dark-primary transition-colors duration-200 border border-gray-800">
                                <div className={`w-10 h-10 bg-gradient-to-br ${platform.color} rounded-lg flex items-center justify-center text-white shadow-md`}>
                                    {platform.icon}
                                </div>
                                <span className="font-medium text-text-primary">{platform.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-dark-card rounded-xl shadow-lg p-6 border border-gray-800">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-text-secondary">Instagram</span>
                            <span className="px-3 py-1 bg-accent-blue text-white text-sm font-bold rounded-full">
                                +$156,841
                            </span>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm p-2 bg-dark-secondary rounded-lg">
                                <span className="text-text-secondary">28.1%</span>
                                <span className="text-text-primary font-semibold">$44,877</span>
                            </div>
                            <div className="flex justify-between text-sm p-2 bg-dark-secondary rounded-lg">
                                <span className="text-text-secondary">14.1%</span>
                                <span className="text-text-primary font-semibold">$22,182</span>
                            </div>
                            <div className="flex justify-between text-sm p-2 bg-accent-blue/20 rounded-lg border border-accent-blue/30">
                                <span className="text-text-primary font-semibold">5.4%</span>
                                <span className="text-text-primary font-bold">$8,569</span>
                            </div>
                        </div>
                        <div className="pt-4 border-t border-gray-800">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-text-secondary">Other</span>
                                <span className="text-sm font-semibold text-text-primary">7.1% $11,188</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default RevenueAnalytics;
