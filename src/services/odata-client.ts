/**
 * ODataクライアント
 * recruitment-data-modelsの型定義を使用したODataクライアント
 */

import type {
    Job,
    Applicant,
    Evaluation,
    Stage,
    ODataCollection
} from 'recruitment-data-models';

// モックデータ（開発用）
const mockJobs: Job[] = [
    {
        id: 'job1',
        title: 'フロントエンドエンジニア',
        department: '開発部',
        employmentType: 'full_time',
        location: '東京',
        salary: '600万円〜900万円',
        description: 'React/TypeScriptを使用したWebアプリケーション開発',
        requirements: ['React経験3年以上', 'TypeScript実務経験', 'チーム開発経験'],
        status: 'active' as any,
        applicantCount: 15,
        createdAt: new Date('2024-11-01'),
        updatedAt: new Date('2024-12-01')
    },
    {
        id: 'job2',
        title: 'バックエンドエンジニア',
        department: '開発部',
        employmentType: 'full_time',
        location: '東京',
        salary: '650万円〜1000万円',
        description: 'Node.js/Pythonを使用したAPI開発',
        requirements: ['バックエンド開発経験5年以上', 'AWS/GCP経験'],
        status: 'active' as any,
        applicantCount: 12,
        createdAt: new Date('2024-11-05'),
        updatedAt: new Date('2024-11-28')
    },
    {
        id: 'job3',
        title: 'プロダクトマネージャー',
        department: '企画部',
        employmentType: 'full_time',
        location: '東京/リモート',
        salary: '700万円〜1200万円',
        description: 'SaaSプロダクトの企画・開発・グロース',
        requirements: ['PM経験3年以上', 'アジャイル開発経験'],
        status: 'active' as any,
        applicantCount: 8,
        createdAt: new Date('2024-11-10'),
        updatedAt: new Date('2024-11-25')
    }
];

const mockApplicants: Applicant[] = [
    {
        id: 'app1',
        name: '山田太郎',
        email: 'yamada.taro@example.com',
        phone: '090-1234-5678',
        jobId: 'job1',
        jobTitle: 'フロントエンドエンジニア',
        stage: 'second_interview',
        appliedAt: new Date('2024-11-15'),
        updatedAt: new Date('2024-11-28'),
        resumeUrl: '/resumes/yamada_taro.pdf',
        avatar: 'https://ui-avatars.com/api/?name=Taro+Yamada&background=6366f1&color=fff',
        experience: '5年',
        currentCompany: '株式会社テックカンパニー',
        education: '東京大学 工学部',
        skills: ['React', 'TypeScript', 'Next.js', 'GraphQL'],
        rating: 4.5,
        notes: '技術力が高く、コミュニケーション能力も優れている。',
        timeline: [
            { date: new Date('2024-11-15'), event: '応募', stage: 'screening' },
            { date: new Date('2024-11-20'), event: '書類選考通過', stage: 'first_interview' },
            { date: new Date('2024-11-25'), event: '一次面接実施', stage: 'second_interview' }
        ]
    },
    {
        id: 'app2',
        name: '佐藤花子',
        email: 'sato.hanako@example.com',
        phone: '080-9876-5432',
        jobId: 'job1',
        jobTitle: 'フロントエンドエンジニア',
        stage: 'first_interview',
        appliedAt: new Date('2024-11-18'),
        updatedAt: new Date('2024-11-26'),
        resumeUrl: '/resumes/sato_hanako.pdf',
        avatar: 'https://ui-avatars.com/api/?name=Hanako+Sato&background=ec4899&color=fff',
        experience: '3年',
        currentCompany: 'デザインスタジオ株式会社',
        education: '早稲田大学 理工学部',
        skills: ['React', 'Vue.js', 'CSS', 'Figma'],
        rating: 4.0,
        notes: 'デザインセンスがあり、フロントエンド全般に強い。',
        timeline: [
            { date: new Date('2024-11-18'), event: '応募', stage: 'screening' },
            { date: new Date('2024-11-22'), event: '書類選考通過', stage: 'first_interview' }
        ]
    },
    {
        id: 'app3',
        name: '鈴木一郎',
        email: 'suzuki.ichiro@example.com',
        phone: '070-1111-2222',
        jobId: 'job2',
        jobTitle: 'バックエンドエンジニア',
        stage: 'offer',
        appliedAt: new Date('2024-11-10'),
        updatedAt: new Date('2024-12-01'),
        resumeUrl: '/resumes/suzuki_ichiro.pdf',
        avatar: 'https://ui-avatars.com/api/?name=Ichiro+Suzuki&background=22c55e&color=fff',
        experience: '7年',
        currentCompany: 'メガベンチャー株式会社',
        education: '京都大学 情報学研究科',
        skills: ['Node.js', 'Python', 'AWS', 'Docker', 'Kubernetes'],
        rating: 5.0,
        notes: '非常に優秀。即戦力として期待できる。',
        timeline: [
            { date: new Date('2024-11-10'), event: '応募', stage: 'screening' },
            { date: new Date('2024-11-13'), event: '書類選考通過', stage: 'first_interview' },
            { date: new Date('2024-11-18'), event: '一次面接実施', stage: 'second_interview' },
            { date: new Date('2024-11-25'), event: '二次面接実施', stage: 'final_interview' },
            { date: new Date('2024-12-01'), event: '内定通知', stage: 'offer' }
        ]
    }
];

const mockStages: Stage[] = [
    { id: 'screening', label: '書類選考', color: '#6366f1', order: 0 },
    { id: 'first_interview', label: '一次面接', color: '#06b6d4', order: 1 },
    { id: 'second_interview', label: '二次面接', color: '#f59e0b', order: 2 },
    { id: 'final_interview', label: '最終面接', color: '#ec4899', order: 3 },
    { id: 'offer', label: '内定', color: '#22c55e', order: 4 }
];

const mockEvaluations: Evaluation[] = [
    {
        id: 'eval1',
        applicantId: 'app1',
        evaluatorName: '採用担当 A',
        rating: 4.5,
        comment: '技術的な質問に対して的確に回答できていた。',
        createdAt: new Date('2024-11-25')
    },
    {
        id: 'eval2',
        applicantId: 'app3',
        evaluatorName: 'CTO',
        rating: 5.0,
        comment: 'アーキテクチャ設計の経験が豊富で、即戦力として期待できる。',
        createdAt: new Date('2024-11-25')
    }
];

/**
 * ODataクライアントクラス
 */
class ODataClient {
    private baseUrl: string;
    private useMockData: boolean;

    constructor(baseUrl: string = 'http://localhost:3001/odata', useMockData: boolean = true) {
        this.baseUrl = baseUrl;
        this.useMockData = useMockData;
    }

    async getJobs(): Promise<Job[]> {
        if (this.useMockData) {
            return Promise.resolve(mockJobs);
        }
        const response = await fetch(`${this.baseUrl}/Jobs`);
        const data: ODataCollection<Job> = await response.json();
        return data.value;
    }

    async getApplicants(): Promise<Applicant[]> {
        if (this.useMockData) {
            return Promise.resolve(mockApplicants);
        }
        const response = await fetch(`${this.baseUrl}/Applicants`);
        const data: ODataCollection<Applicant> = await response.json();
        return data.value;
    }

    async getApplicant(id: string): Promise<Applicant | null> {
        if (this.useMockData) {
            return Promise.resolve(mockApplicants.find(a => a.id === id) || null);
        }
        const response = await fetch(`${this.baseUrl}/Applicants('${id}')?$expand=evaluations,job`);
        return await response.json();
    }

    async getStages(): Promise<Stage[]> {
        if (this.useMockData) {
            return Promise.resolve(mockStages);
        }
        const response = await fetch(`${this.baseUrl}/Stages`);
        const data: ODataCollection<Stage> = await response.json();
        return data.value;
    }

    async getEvaluations(applicantId: string): Promise<Evaluation[]> {
        if (this.useMockData) {
            return Promise.resolve(mockEvaluations.filter(e => e.applicantId === applicantId));
        }
        const response = await fetch(`${this.baseUrl}/Evaluations?$filter=applicantId eq '${applicantId}'`);
        const data: ODataCollection<Evaluation> = await response.json();
        return data.value;
    }

    async getApplicantCountByStage(): Promise<Record<string, number>> {
        const applicants = await this.getApplicants();
        const counts: Record<string, number> = {};

        applicants.forEach(applicant => {
            counts[applicant.stage] = (counts[applicant.stage] || 0) + 1;
        });

        return counts;
    }
}

export const odataClient = new ODataClient('http://localhost:3001/odata', true);

export default ODataClient;
