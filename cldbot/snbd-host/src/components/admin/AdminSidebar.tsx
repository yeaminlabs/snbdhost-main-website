import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Server, Users, CreditCard, Settings, LogOut, Type, PenTool } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export default function AdminSidebar() {
    const location = useLocation();
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLogout = async () => {
        await logout();
        navigate('/admin/login');
    };

    const links = [
        { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
        { name: 'Servers', path: '/admin/servers', icon: <Server size={20} /> },
        { name: 'Site Content', path: '/admin/content', icon: <Type size={20} /> },
        { name: 'Design', path: '/admin/design', icon: <PenTool size={20} /> },
        { name: 'Users', path: '/admin/users', icon: <Users size={20} /> },
        { name: 'Billing', path: '/admin/billing', icon: <CreditCard size={20} /> },
        { name: 'Settings', path: '/admin/settings', icon: <Settings size={20} /> },
    ];

    return (
        <div className="w-64 bg-[#0A0A0A] border-r border-white/5 h-screen fixed left-0 top-0 flex flex-col z-50">
            {/* Logo Area */}
            <div className="h-20 flex items-center px-6 border-b border-white/5">
                <div className="font-black text-xl text-white tracking-tighter">
                    SNBD <span className="text-[var(--color-brand-red)]">ADMIN</span>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                {links.map((link) => {
                    const isActive = location.pathname === link.path;
                    return (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${isActive
                                ? 'bg-[var(--color-brand-red)] text-white shadow-lg shadow-red-900/20'
                                : 'text-white/50 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            {link.icon}
                            {link.name}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer / Back to Site */}
            <div className="p-4 border-t border-white/5 space-y-2">
                <Link
                    to="/"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/30 hover:text-white hover:bg-white/5 transition-all text-sm font-medium group"
                >
                    <LayoutDashboard size={20} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Website
                </Link>
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500/50 hover:text-red-500 hover:bg-red-500/10 transition-all text-sm font-medium group"
                >
                    <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
                    Logout
                </button>
            </div>
        </div>
    );
}
