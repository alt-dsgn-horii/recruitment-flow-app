import { useEffect, useState } from 'react';
import { Star, Mail, Phone, Briefcase } from 'lucide-react';
import { odataClient } from '../services/odata-client';
import type { Applicant, Stage } from 'recruitment-data-models';
import './Applicants.css';

export default function Applicants() {
    const [applicants, setApplicants] = useState<Applicant[]>([]);
    const [stages, setStages] = useState<Stage[]>([]);
    const [selectedStage, setSelectedStage] = useState<string>('all');

    useEffect(() => {
        loadData();
    }, []);

    async function loadData() {
        try {
            const [applicantsData, stagesData] = await Promise.all([
                odataClient.getApplicants(),
                odataClient.getStages()
            ]);
            setApplicants(applicantsData);
            setStages(stagesData);
        } catch (error) {
            console.error('Failed to load data:', error);
        }
    }

    const filteredApplicants = applicants.filter(applicant => {
        if (selectedStage === 'all') return true;
        return applicant.stage === selectedStage;
    });

    return (
        <div className="applicants-page fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">応募者管理</h1>
                    <p className="page-subtitle">応募者の選考状況を管理できます</p>
                </div>
            </div>

            {/* ステージフィルター */}
            <div className="stage-filter">
                <button
                    className={`stage-filter-btn ${selectedStage === 'all' ? 'active' : ''}`}
                    onClick={() => setSelectedStage('all')}
                >
                    すべて ({applicants.length})
                </button>
                {stages.map(stage => {
                    const count = applicants.filter(a => a.stage === stage.id).length;
                    return (
                        <button
                            key={stage.id}
                            className={`stage-filter-btn ${selectedStage === stage.id ? 'active' : ''}`}
                            onClick={() => setSelectedStage(stage.id)}
                            style={{
                                borderColor: selectedStage === stage.id ? stage.color : 'transparent',
                                color: selectedStage === stage.id ? stage.color : undefined
                            }}
                        >
                            {stage.label} ({count})
                        </button>
                    );
                })}
            </div>

            {/* 応募者グリッド */}
            <div className="applicants-grid">
                {filteredApplicants.map(applicant => {
                    const stage = stages.find(s => s.id === applicant.stage);

                    return (
                        <div key={applicant.id} className="applicant-card card">
                            <div className="applicant-header">
                                <img
                                    src={applicant.avatar}
                                    alt={applicant.name}
                                    className="applicant-avatar-large"
                                />
                                <div className="applicant-header-info">
                                    <h3 className="applicant-name">{applicant.name}</h3>
                                    <div className="applicant-contact">
                                        <span className="contact-item">
                                            <Mail size={14} />
                                            {applicant.email}
                                        </span>
                                        <span className="contact-item">
                                            <Phone size={14} />
                                            {applicant.phone}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="applicant-body">
                                <div className="applicant-job-info">
                                    <Briefcase size={16} />
                                    <span>{applicant.jobTitle}</span>
                                </div>

                                <div className="applicant-details">
                                    <div className="detail-row">
                                        <span className="detail-label">経験</span>
                                        <span className="detail-value">{applicant.experience}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="detail-label">現職</span>
                                        <span className="detail-value">{applicant.currentCompany}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="detail-label">学歴</span>
                                        <span className="detail-value">{applicant.education}</span>
                                    </div>
                                </div>

                                <div className="applicant-skills">
                                    {applicant.skills.slice(0, 4).map((skill, index) => (
                                        <span key={index} className="skill-tag">{skill}</span>
                                    ))}
                                    {applicant.skills.length > 4 && (
                                        <span className="skill-tag">+{applicant.skills.length - 4}</span>
                                    )}
                                </div>

                                <div className="applicant-rating">
                                    <div className="rating-stars">
                                        {[1, 2, 3, 4, 5].map(star => (
                                            <Star
                                                key={star}
                                                size={16}
                                                fill={star <= applicant.rating ? '#f59e0b' : 'none'}
                                                color={star <= applicant.rating ? '#f59e0b' : '#d1d5db'}
                                            />
                                        ))}
                                    </div>
                                    <span className="rating-value">{applicant.rating.toFixed(1)}</span>
                                </div>
                            </div>

                            <div className="applicant-footer">
                                {stage && (
                                    <span
                                        className="stage-badge"
                                        style={{
                                            background: `${stage.color}20`,
                                            color: stage.color,
                                            borderColor: stage.color
                                        }}
                                    >
                                        {stage.label}
                                    </span>
                                )}
                                <button className="btn btn-primary">詳細を見る</button>
                            </div>
                        </div>
                    );
                })}
            </div>

            {filteredApplicants.length === 0 && (
                <div className="empty-state">
                    <p>該当する応募者がいません</p>
                </div>
            )}
        </div>
    );
}
