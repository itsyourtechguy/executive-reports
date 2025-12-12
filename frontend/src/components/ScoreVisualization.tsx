import React from 'react';
import './ScoreVisualization.css';

interface ScoreVisualizationProps {
    score: number;
    status: 'critical' | 'average' | 'strong';
    trendData: number[];
}

const ScoreVisualization: React.FC<ScoreVisualizationProps> = ({ score, status, trendData }) => {
    const circumference = 2 * Math.PI * 90;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    const getStatusColor = () => {
        switch (status) {
            case 'critical': return '#ef4444';
            case 'average': return '#f59e0b';
            case 'strong': return '#10b981';
            default: return '#6366f1';
        }
    };

    return (
        <div className="score-visualization">
            <div className="radial-score">
                <svg width="220" height="220" viewBox="0 0 220 220">
                    {/* Background circle */}
                    <circle
                        cx="110"
                        cy="110"
                        r="90"
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.05)"
                        strokeWidth="12"
                    />
                    {/* Progress circle */}
                    <circle
                        cx="110"
                        cy="110"
                        r="90"
                        fill="none"
                        stroke={getStatusColor()}
                        strokeWidth="12"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        transform="rotate(-90 110 110)"
                        className="progress-circle"
                    />
                </svg>
                <div className="score-content">
                    <div className="score-value">{score}%</div>
                    <div className="score-label">Performance</div>
                </div>
            </div>

            <div className="trend-chart">
                <div className="trend-bars">
                    {trendData.map((value, index) => (
                        <div key={index} className="trend-bar-wrapper">
                            <div
                                className="trend-bar"
                                style={{
                                    height: `${(value / Math.max(...trendData)) * 100}%`,
                                    backgroundColor: index === trendData.length - 1 ? getStatusColor() : 'rgba(255, 255, 255, 0.2)'
                                }}
                            />
                        </div>
                    ))}
                </div>
                <div className="trend-label">5-Period Trend</div>
            </div>
        </div>
    );
};

export default ScoreVisualization;
