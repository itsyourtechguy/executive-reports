import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchOverview } from '../services/api';
import type { OverviewData } from '../services/api';
import ScoreVisualization from '../components/ScoreVisualization';
import './SectionOverview.css';

const SectionOverview: React.FC = () => {
    const [data, setData] = useState<OverviewData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                const result = await fetchOverview();
                setData(result);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to load data');
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="error">
                <div className="error-message">⚠️ {error || 'No data available'}</div>
                <button className="btn btn-primary" onClick={() => window.location.reload()}>
                    Retry
                </button>
            </div>
        );
    }

    const getStatusClass = () => {
        switch (data.status) {
            case 'critical': return 'status-critical';
            case 'average': return 'status-average';
            case 'strong': return 'status-strong';
            default: return '';
        }
    };

    const getStatusIcon = () => {
        switch (data.status) {
            case 'critical': return '⚠️';
            case 'average': return '⚡';
            case 'strong': return '✓';
            default: return '';
        }
    };

    return (
        <div className="section-overview">
            <div className="container">
                <header className="overview-header">
                    <div className="header-content">
                        <div className="section-badge">Executive Report</div>
                        <h1 className="section-title">{data.section_title}</h1>
                        <div className={`status-badge ${getStatusClass()}`}>
                            <span className="status-icon">{getStatusIcon()}</span>
                            <span className="status-text">{data.status_label}</span>
                        </div>
                    </div>
                    <div className="header-meta">
                        <span className="last-updated">
                            Last updated: {new Date(data.last_updated).toLocaleString()}
                        </span>
                    </div>
                </header>

                <div className="overview-content">
                    <div className="score-section card">
                        <ScoreVisualization
                            score={data.main_score}
                            status={data.status}
                            trendData={data.trend_data}
                        />
                    </div>

                    <div className="metrics-grid">
                        <div className="metric-card card">
                            <div className="metric-label">Current Score</div>
                            <div className="metric-value">{data.main_score}%</div>
                            <div className="metric-description">Overall performance rating</div>
                        </div>

                        <div className="metric-card card">
                            <div className="metric-label">Benchmark Gap</div>
                            <div className={`metric-value ${data.comparative_metric.value < 0 ? 'negative' : 'positive'}`}>
                                {data.comparative_metric.value > 0 ? '+' : ''}{data.comparative_metric.value}%
                            </div>
                            <div className="metric-description">{data.comparative_metric.label}</div>
                        </div>

                        <div className="metric-card card">
                            <div className="metric-label">Target Benchmark</div>
                            <div className="metric-value">{data.comparative_metric.benchmark}%</div>
                            <div className="metric-description">Industry standard</div>
                        </div>
                    </div>

                    <div className="action-section">
                        <button
                            className="btn btn-primary btn-large"
                            onClick={() => navigate('/insights')}
                        >
                            View Detailed Insights
                            <span className="arrow">→</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SectionOverview;
