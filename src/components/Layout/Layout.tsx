import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Briefcase, Users, BarChart3 } from 'lucide-react';
import './Layout.css';

interface LayoutProps {
    children: React.ReactNode;
}

const navigation = [
    { name: 'ダッシュボード', href: '/', icon: LayoutDashboard },
    { name: '求人管理', href: '/jobs', icon: Briefcase },
    { name: '応募者管理', href: '/applicants', icon: Users },
];

export default function Layout({ children }: LayoutProps) {
    const location = useLocation();

    return (
        <div className="layout">
            {/* サイドバー */}
            <aside className="sidebar">
                <div className="sidebar-header">
                    <BarChart3 size={32} className="logo-icon" />
                    <h1 className="logo-text">採用管理</h1>
                </div>

                <nav className="sidebar-nav">
                    {navigation.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.href;

                        return (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={`nav-item ${isActive ? 'active' : ''}`}
                            >
                                <Icon size={20} />
                                <span>{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>
            </aside>

            {/* メインコンテンツ */}
            <main className="main-content">
                <div className="content-wrapper">
                    {children}
                </div>
            </main>
        </div>
    );
}
