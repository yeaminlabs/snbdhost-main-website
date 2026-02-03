import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Loader2 } from 'lucide-react';

export default function ProtectedRoute() {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen bg-[#050505] flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-[var(--color-brand-red)] animate-spin" />
            </div>
        );
    }

    // Check if user is logged in
    if (!user) {
        return <Navigate to="/admin/login" replace />;
    }

    return <Outlet />;
}
