import AdminSidebar from '../../components/admin/AdminSidebar';
import { Server, DollarSign, Users, Activity, ArrowUp, ArrowDown } from 'lucide-react';

export default function AdminDashboard() {
    const stats = [
        { title: 'Total Revenue', value: '৳854,320', change: '+12.5%', trend: 'up', icon: <DollarSign size={20} />, color: 'text-green-500', bg: 'bg-green-500/10' },
        { title: 'Active Servers', value: '1,245', change: '+5.2%', trend: 'up', icon: <Server size={20} />, color: 'text-blue-500', bg: 'bg-blue-500/10' },
        { title: 'Active Users', value: '892', change: '+3.1%', trend: 'up', icon: <Users size={20} />, color: 'text-purple-500', bg: 'bg-purple-500/10' },
        { title: 'System Health', value: '99.9%', change: '-0.1%', trend: 'down', icon: <Activity size={20} />, color: 'text-[var(--color-brand-red)]', bg: 'bg-red-500/10' },
    ];

    const recentActivity = [
        { id: 1, user: 'Ahmed R.', action: 'Deployed new VPS (4vCPU)', time: '2 mins ago' },
        { id: 2, user: 'Sarah J.', action: 'Opened Support Ticket #4492', time: '15 mins ago' },
        { id: 3, user: 'Tanvir H.', action: 'Upgraded to Pro Plan', time: '1 hour ago' },
        { id: 4, user: 'Karim A.', action: 'Failed Login Attempt', time: '2 hours ago', alert: true },
        { id: 5, user: 'Rafiq M.', action: 'New User Registration', time: '3 hours ago' },
    ];

    return (
        <div className="bg-[#050505] min-h-screen text-white flex">
            <AdminSidebar />

            <div className="flex-1 ml-64 p-8">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-2xl font-black tracking-tight">Dashboard Overview</h1>
                        <p className="text-white/40 text-sm">Welcome back, Administrator.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-xs font-bold text-green-500">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            All Systems Operational
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, i) => (
                        <div key={i} className="p-6 rounded-2xl bg-[#0F0F0F] border border-white/5 hover:border-white/10 transition-colors">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                                    {stat.icon}
                                </div>
                                <div className={`flex items-center gap-1 text-xs font-bold ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                                    {stat.trend === 'up' ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                                    {stat.change}
                                </div>
                            </div>
                            <div className="text-2xl font-black mb-1">{stat.value}</div>
                            <div className="text-xs text-white/30 font-medium uppercase tracking-wider">{stat.title}</div>
                        </div>
                    ))}
                </div>

                {/* Activity & Charts (Charts coming later) */}
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Recent Activity */}
                    <div className="lg:col-span-1 p-6 rounded-2xl bg-[#0F0F0F] border border-white/5">
                        <h2 className="text-lg font-bold mb-6">Recent Activity</h2>
                        <div className="space-y-6">
                            {recentActivity.map((activity) => (
                                <div key={activity.id} className="flex gap-4">
                                    <div className={`w-2 h-2 mt-2 rounded-full shrink-0 ${activity.alert ? 'bg-red-500' : 'bg-white/20'}`}></div>
                                    <div>
                                        <p className="text-sm text-white font-medium">{activity.action}</p>
                                        <p className="text-xs text-white/30 mt-1">{activity.user} • {activity.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Placeholder for Revenue Chart */}
                    <div className="lg:col-span-2 p-6 rounded-2xl bg-[#0F0F0F] border border-white/5 flex items-center justify-center min-h-[300px]">
                        <div className="text-center">
                            <Activity size={48} className="text-white/10 mx-auto mb-4" />
                            <p className="text-white/30 font-medium">Revenue Analytics Chart</p>
                            <p className="text-xs text-white/20">(Integration pending)</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
