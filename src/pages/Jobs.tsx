import { useEffect, useState } from 'react';
import { Briefcase, MapPin, DollarSign, Users } from 'lucide-react';
import { odataClient } from '../services/odata-client';
import type { Job } from 'recruitment-data-models';
import './Jobs.css';

export default function Jobs() {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [filter, setFilter] = useState<'all' | 'active' | 'closed'>('all');

    useEffect(() => {
        loadJobs();
    }, []);

    async function loadJobs() {
        try {
            const data = await odataClient.getJobs();
            setJobs(data);
        } catch (error) {
            console.error('Failed to load jobs:', error);
        }
    }

    const filteredJobs = jobs.filter(job => {
        if (filter === 'all') return true;
        return job.status === filter;
    });

    return (
        <div className="jobs-page fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">求人管理</h1>
                    <p className="page-subtitle">募集中の求人を管理できます</p>
                </div>
                <button className="btn btn-primary">
                    <Briefcase size={20} />
                    新規求人作成
                </button>
            </div>

            {/* フィルター */}
            <div className="filter-bar">
                <button
                    className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                    onClick={() => setFilter('all')}
                >
                    すべて ({jobs.length})
                </button>
                <button
                    className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
                    onClick={() => setFilter('active')}
                >
                    募集中 ({jobs.filter(j => j.status === 'active').length})
                </button>
                <button
                    className={`filter-btn ${filter === 'closed' ? 'active' : ''}`}
                    onClick={() => setFilter('closed')}
                >
                    募集終了 ({jobs.filter(j => j.status === 'closed').length})
                </button>
            </div>

            {/* 求人カードグリッド */}
            <div className="jobs-grid">
                {filteredJobs.map(job => (
                    <div key={job.id} className="job-card card">
                        <div className="job-header">
                            <div>
                                <h3 className="job-title">{job.title}</h3>
                                <div className="job-meta">
                                    <span className="job-department">{job.department}</span>
                                    <span className="job-type">{getEmploymentTypeLabel(job.employmentType)}</span>
                                </div>
                            </div>
                            <span className={`badge badge-${job.status === 'active' ? 'success' : 'secondary'}`}>
                                {job.status === 'active' ? '募集中' : '募集終了'}
                            </span>
                        </div>

                        <div className="job-body">
                            <p className="job-description">{job.description}</p>

                            <div className="job-details">
                                <div className="job-detail-item">
                                    <MapPin size={16} />
                                    <span>{job.location}</span>
                                </div>
                                <div className="job-detail-item">
                                    <DollarSign size={16} />
                                    <span>{job.salary}</span>
                                </div>
                                <div className="job-detail-item">
                                    <Users size={16} />
                                    <span>{job.applicantCount}人応募</span>
                                </div>
                            </div>

                            <div className="job-requirements">
                                <div className="requirements-label">必須要件</div>
                                <div className="requirements-tags">
                                    {job.requirements.slice(0, 3).map((req, index) => (
                                        <span key={index} className="requirement-tag">{req}</span>
                                    ))}
                                    {job.requirements.length > 3 && (
                                        <span className="requirement-tag">+{job.requirements.length - 3}</span>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="job-footer">
                            <button className="btn btn-secondary">詳細を見る</button>
                            <button className="btn btn-primary">応募者を見る</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function getEmploymentTypeLabel(type: string): string {
    const labels: Record<string, string> = {
        'full_time': '正社員',
        'contract': '契約社員',
        'part_time': 'パート',
        'freelance': '業務委託',
        'intern': 'インターン'
    };
    return labels[type] || type;
}
