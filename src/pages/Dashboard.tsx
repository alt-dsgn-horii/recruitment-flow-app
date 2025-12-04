import { useEffect, useState } from 'react';
import { TrendingUp, Users, Briefcase, CheckCircle } from 'lucide-react';
import { odataClient } from '../services/odata-client';
import type { Applicant, Stage } from 'recruitment-data-models';
import './Dashboard.css';

interface Stats {
    totalJobs: number;
    totalApplicants: number;
    offers: number;
    activeJobs: number;
}

export default function Dashboard() {
    const [stats, setStats] = useState<Stats>({
        totalJobs: 0,
        totalApplicants: 0,
        offers: 0,
        activeJobs: 0
    });
    const [stageCounts, setStageCounts] = useState<Record<string, number>>({});
    const [stages, setStages] = useState<Stage[]>([]);
    const [recentApplicants, setRecentApplicants] = useState<Applicant[]>([]);

    useEffect(() => {
        loadDashboardData();
    }, []);

    async function loadDashboardData() {
        try {
            const [jobs, applicants, stagesData, counts] = await Promise.all([
                odataClient.getJobs(),
                odataClient.getApplicants(),
                odataClient.getStages(),
                odataClient.getApplicantCountByStage()
            ]);

            setStats({
                totalJobs: jobs.length,
                totalApplicants: applicants.length,
                offers: applicants.filter(a => a.stage === 'offer').length,
                activeJobs: jobs.filter(j => j.status === 'active').length
            });

            setStageCounts(counts);
            setStages(stagesData);

            // 最近の応募者（最新5件）
            const sorted = [...applicants].sort((a, b) =>
                new Date(b.appliedAt).getTime() - new Date(a.appliedAt).getTime()
            );
            setRecentApplicants(sorted.slice(0, 5));
        } catch (error) {
            console.error('Failed to load dashboard data:', error);
        }
    }

    return (
        <div className="dashboard fade-in">
            <h1 className="page-title">ダッシュボード</h1>
            <p className="page-subtitle">採用活動の概要を確認できます</p>

            {/* 統計カード */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: '#e0e7ff' }}>
                        <Briefcase size={24} color="#6366f1" />
                    </div>
                    <div className="stat-content">
                        <div className="stat-label">募集中の求人</div>
                        <div className="stat-value">{stats.activeJobs}</div>
                        <div className="stat-change">全{stats.totalJobs}件</div>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon" style={{ background: '#dbeafe' }}>
                        <Users size={24} color="#3b82f6" />
                    </div>
                    <div className="stat-content">
                        <div className="stat-label">総応募者数</div>
                        <div className="stat-value">{stats.totalApplicants}</div>
                        <div className="stat-change">
                            <TrendingUp size={16} /> 今月
                        </div>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon" style={{ background: '#d1fae5' }}>
                        <CheckCircle size={24} color="#22c55e" />
                    </div>
                    <div className="stat-content">
                        <div className="stat-label">内定者数</div>
                        <div className="stat-value">{stats.offers}</div>
                        <div className="stat-change">今月の実績</div>
                    </div>
                </div>
            </div>

            {/* ステージ別分布 */}
            <div className="card mt-lg">
                <div className="card-header">
                    <h2 className="card-title">選考ステージ別応募者数</h2>
                </div>
                <div className="card-body">
                    <div className="stage-distribution">
                        {stages.map(stage => {
                            const count = stageCounts[stage.id] || 0;
                            const percentage = stats.totalApplicants > 0
                                ? (count / stats.totalApplicants) * 100
                                : 0;

                            return (
                                <div key={stage.id} className="stage-item">
                                    <div className="stage-header">
                                        <span className="stage-label">{stage.label}</span>
                                        <span className="stage-count">{count}人</span>
                                    </div>
                                    <div className="stage-bar">
                                        <div
                                            className="stage-bar-fill"
                                            style={{
                                                width: `${percentage}%`,
                                                background: stage.color
                                            }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* 最近の応募者 */}
            <div className="card mt-lg">
                <div className="card-header">
                    <h2 className="card-title">最近の応募者</h2>
                </div>
                <div className="card-body">
                    <div className="recent-applicants">
                        {recentApplicants.map(applicant => {
                            const stage = stages.find(s => s.id === applicant.stage);

                            return (
                                <div key={applicant.id} className="applicant-row">
                                    <img
                                        src={applicant.avatar}
                                        alt={applicant.name}
                                        className="applicant-avatar"
                                    />
                                    <div className="applicant-info">
                                        <div className="applicant-name">{applicant.name}</div>
                                        <div className="applicant-job">{applicant.jobTitle}</div>
                                    </div>
                                    <div className="applicant-meta">
                                        {stage && (
                                            <span
                                                className="badge"
                                                style={{
                                                    background: `${stage.color}20`,
                                                    color: stage.color
                                                }}
                                            >
                                                {stage.label}
                                            </span>
                                        )}
                                        <span className="applicant-date">
                                            {new Date(applicant.appliedAt).toLocaleDateString('ja-JP')}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
