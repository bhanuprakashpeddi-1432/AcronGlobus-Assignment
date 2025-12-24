import React from 'react';
import { FileText, Clock } from 'lucide-react';

const BottomSection = () => {
    const invoices = [
        { id: 'INV-001', name: 'Website Redesign', date: 'Dec 20, 2025', amount: '$5,400.00' },
        { id: 'INV-002', name: 'Mobile App Development', date: 'Dec 18, 2025', amount: '$12,800.00' },
        { id: 'INV-003', name: 'SEO Optimization', date: 'Dec 15, 2025', amount: '$3,200.00' },
        { id: 'INV-004', name: 'Brand Identity', date: 'Dec 12, 2025', amount: '$8,500.00' },
        { id: 'INV-005', name: 'Content Writing', date: 'Dec 10, 2025', amount: '$2,100.00' },
    ];

    const activities = [
        { user: 'John Doe', time: 'Just now', invoice: 'INV-001', avatar: 'JD', color: 'from-blue-500 to-cyan-500' },
        { user: 'Sarah Smith', time: '15 minutes ago', invoice: 'INV-002', avatar: 'SS', color: 'from-purple-500 to-pink-500' },
        { user: 'Mike Johnson', time: '1 hour ago', invoice: 'INV-003', avatar: 'MJ', color: 'from-green-500 to-emerald-500' },
        { user: 'Emily Davis', time: '2 hours ago', invoice: 'INV-004', avatar: 'ED', color: 'from-orange-500 to-red-500' },
        { user: 'Chris Wilson', time: '5 hours ago', invoice: 'INV-005', avatar: 'CW', color: 'from-yellow-500 to-amber-500' },
    ];

    return (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* New Invoice Table */}
            <div className="lg:col-span-2 bg-dark-secondary rounded-card p-6 border border-gray-800 card-hover">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-text-primary">New Invoice</h3>
                    <button className="text-accent-blue text-sm font-medium hover:text-blue-400 transition-colors">
                        View All
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-800">
                                <th className="text-left py-3 px-4 text-sm font-semibold text-text-secondary">Invoice ID</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-text-secondary">Invoice Name</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-text-secondary">Date</th>
                                <th className="text-right py-3 px-4 text-sm font-semibold text-text-secondary">Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {invoices.map((invoice, index) => (
                                <tr
                                    key={index}
                                    className="border-b border-gray-800/50 hover:bg-dark-card transition-colors"
                                >
                                    <td className="py-4 px-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-accent-blue/10 flex items-center justify-center">
                                                <FileText size={16} className="text-accent-blue" />
                                            </div>
                                            <span className="text-sm font-medium text-text-primary">{invoice.id}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-4 text-sm text-text-primary">{invoice.name}</td>
                                    <td className="py-4 px-4 text-sm text-text-secondary">{invoice.date}</td>
                                    <td className="py-4 px-4 text-sm font-semibold text-text-primary text-right">{invoice.amount}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-dark-secondary rounded-card p-6 border border-gray-800 card-hover">
                <h3 className="text-xl font-bold text-text-primary mb-6">Recent Activity</h3>
                <div className="space-y-4">
                    {activities.map((activity, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-dark-card transition-colors">
                            <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${activity.color} flex items-center justify-center text-white text-sm font-semibold flex-shrink-0`}>
                                {activity.avatar}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-text-primary mb-1">{activity.user}</p>
                                <div className="flex items-center gap-2 text-xs text-text-secondary">
                                    <Clock size={12} />
                                    <span>{activity.time}</span>
                                </div>
                                <p className="text-xs text-accent-blue mt-1">Invoice: {activity.invoice}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BottomSection;
