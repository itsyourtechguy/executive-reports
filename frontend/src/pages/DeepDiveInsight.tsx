import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchInsights } from '../services/api';
import type { InsightsData } from '../services/api';
import InsightBlock from '../components/InsightBlock';
import './DeepDiveInsight.css';

const DeepDiveInsight: React.FC = () => {
    const [data, setData] = useState<InsightsData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                const result = await fetchInsights();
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

    return (
        <div className="deep-dive-insight">
            <div className="container">
                <header className="insight-header">
                    <button
                        className="btn btn-secondary back-button"
                        onClick={() => navigate('/')}
                    >
                        ← Back to Overview
                    </button>

                    <div className="header-content">
                        <div className="insight-badge">Deep Dive Analysis</div>
                        <h1 className="insight-headline">{data.headline}</h1>
                        <p className="insight-summary">{data.summary}</p>
                    </div>
                </header>

                <div className="insights-container">
                    {data.insights.map((insight, index) => (
                        <InsightBlock
                            key={insight.id}
                            insight={insight}
                            index={index}
                        />
                    ))}
                </div>

                <div className="navigation-section">
                    <div className="nav-controls">
                        <button
                            className="btn btn-secondary"
                            disabled={!data.navigation.has_previous}
                        >
                            ← Previous Insight
                        </button>

                        <div className="page-indicator">
                            <span className="current-page">{data.navigation.current_page}</span>
                            <span className="separator">/</span>
                            <span className="total-pages">{data.navigation.total_pages}</span>
                        </div>

                        <button
                            className="btn btn-primary"
                            disabled={!data.navigation.has_next}
                        >
                            Next Insight →
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DeepDiveInsight;
