import React from 'react';
import { Wallet, CreditCard, TrendingUp, DollarSign } from 'lucide-react';

const MetricCards = () => {
    const metrics = [
        {
            title: 'Total Earnings',
            value: '$76,034.00',
            icon: Wallet,
            change: '+12.5%',
            isPrimary: true,
        },
        {
            title: 'Total Spending',
            value: '$23,456.00',
            icon: CreditCard,
            change: '-8.2%',
            isPrimary: false,
        },
        {
            title: 'Total Investment',
            value: '$45,678.00',
            icon: TrendingUp,
            change: '+15.3%',
            isPrimary: false,
        },
        {
            title: 'Total Savings',
            value: '$52,378.00',
            icon: DollarSign,
            change: '+9.7%',
            isPrimary: false,
        },
    ];

    return (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {metrics.map((metric, index) => (
                <div
                    key={index}
                    className={`rounded-card p-6 card-hover ${metric.isPrimary
                            ? 'bg-gradient-to-br from-accent-blue to-blue-600 shadow-xl shadow-accent-blue/20'
                            : 'bg-dark-secondary border border-gray-800'
                        }`}
                >
                    <div className="flex items-start justify-between mb-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${metric.isPrimary ? 'bg-white/20' : 'bg-accent-blue/10'
                            }`}>
                            <metric.icon size={24} className={metric.isPrimary ? 'text-white' : 'text-accent-blue'} />
                        </div>
                        <span className={`text-sm font-semibold px-2 py-1 rounded ${metric.change.startsWith('+')
                                ? 'bg-green-500/20 text-green-400'
                                : 'bg-red-500/20 text-red-400'
                            }`}>
                            {metric.change}
                        </span>
                    </div>
                    <p className={`text-sm mb-2 ${metric.isPrimary ? 'text-white/80' : 'text-text-secondary'}`}>
                        {metric.title}
                    </p>
                    <p className={`text-3xl font-bold ${metric.isPrimary ? 'text-white' : 'text-text-primary'}`}>
                        {metric.value}
                    </p>
                </div>
            ))}
        </section>
    );
};

export default MetricCards;
