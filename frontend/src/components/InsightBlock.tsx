import React from 'react';
import type { Insight } from '../services/api';
import './InsightBlock.css';

interface InsightBlockProps {
    insight: Insight;
    index: number;
}

const InsightBlock: React.FC<InsightBlockProps> = ({ insight, index }) => {
    const getImpactClass = () => {
        switch (insight.impact) {
            case 'high': return 'impact-high';
            case 'medium': return 'impact-medium';
            case 'low': return 'impact-low';
            default: return '';
        }
    };

    const getImpactColor = () => {
        switch (insight.impact) {
            case 'high': return '#ef4444';
            case 'medium': return '#f59e0b';
            case 'low': return '#10b981';
            default: return '#6366f1';
        }
    };

    const maxTrendValue = Math.max(...insight.trend);
    const minTrendValue = Math.min(...insight.trend);

    return (
        <div className="insight-block card" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="insight-header">
                <div className="insight-number">#{index + 1}</div>
                <div className={`impact-badge ${getImpactClass()}`}>
                    {insight.impact} impact
                </div>
            </div>

            <h3 className="insight-title">{insight.title}</h3>
            <p className="insight-description">{insight.description}</p>

            <div className="insight-metrics">
                <div className="metric-display">
                    <div className="metric-value-large" style={{ color: getImpactColor() }}>
                        {insight.metric_value}%
                    </div>
                    <div className="metric-label-small">{insight.metric_label}</div>
                </div>

                <div className="sparkline">
                    <svg width="120" height="40" viewBox="0 0 120 40">
                        <defs>
                            <linearGradient id={`gradient-${insight.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor={getImpactColor()} stopOpacity="0.3" />
                                <stop offset="100%" stopColor={getImpactColor()} stopOpacity="0.05" />
                            </linearGradient>
                        </defs>

                        {/* Area under the line */}
                        <path
                            d={`M 0 40 ${insight.trend.map((value, i) => {
                                const x = (i / (insight.trend.length - 1)) * 120;
                                const y = 40 - ((value - minTrendValue) / (maxTrendValue - minTrendValue)) * 30;
                                return `L ${x} ${y}`;
                            }).join(' ')} L 120 40 Z`}
                            fill={`url(#gradient-${insight.id})`}
                        />

                        {/* Line */}
                        <polyline
                            points={insight.trend.map((value, i) => {
                                const x = (i / (insight.trend.length - 1)) * 120;
                                const y = 40 - ((value - minTrendValue) / (maxTrendValue - minTrendValue)) * 30;
                                return `${x},${y}`;
                            }).join(' ')}
                            fill="none"
                            stroke={getImpactColor()}
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />

                        {/* Points */}
                        {insight.trend.map((value, i) => {
                            const x = (i / (insight.trend.length - 1)) * 120;
                            const y = 40 - ((value - minTrendValue) / (maxTrendValue - minTrendValue)) * 30;
                            return (
                                <circle
                                    key={i}
                                    cx={x}
                                    cy={y}
                                    r="3"
                                    fill={getImpactColor()}
                                    className="sparkline-point"
                                />
                            );
                        })}
                    </svg>
                    <div className="sparkline-label">Trend</div>
                </div>
            </div>
        </div>
    );
};

export default InsightBlock;
