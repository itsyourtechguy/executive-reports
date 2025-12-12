import { API } from "../constants/Constants";

export interface OverviewData {
    section_title: string;
    main_score: number;
    status: 'critical' | 'average' | 'strong';
    status_label: string;
    comparative_metric: {
        value: number;
        label: string;
        benchmark: number;
    };
    trend_data: number[];
    last_updated: string;
}

export interface Insight {
    id: number;
    title: string;
    description: string;
    impact: 'high' | 'medium' | 'low';
    metric_value: number;
    metric_label: string;
    trend: number[];
}

export interface InsightsData {
    headline: string;
    summary: string;
    insights: Insight[];
    navigation: {
        has_previous: boolean;
        has_next: boolean;
        current_page: number;
        total_pages: number;
    };
}

const API_BASE_URL = API;

export const fetchOverview = async (): Promise<OverviewData> => {
    const response = await fetch(`${API_BASE_URL}/overview`);
    if (!response.ok) {
        throw new Error('Failed to fetch overview data');
    }
    return response.json();
};

export const fetchInsights = async (): Promise<InsightsData> => {
    const response = await fetch(`${API_BASE_URL}/insights`);
    if (!response.ok) {
        throw new Error('Failed to fetch insights data');
    }
    return response.json();
};
