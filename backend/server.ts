import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
const PORT = 8000;

// Configure CORS
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:3000'],
    credentials: true,
}));

app.use(express.json());

// Root endpoint
app.get('/', (req: Request, res: Response) => {
    res.json({ message: 'Fast Track Dashboard API' });
});

// Overview endpoint
app.get('/overview', (req: Request, res: Response) => {
    res.json({
        section_title: 'Strategy in Action',
        main_score: 54,
        status: 'critical',  // critical, average, strong
        status_label: 'Critical',
        comparative_metric: {
            value: -15,
            label: '15% below benchmark',
            benchmark: 69
        },
        trend_data: [45, 48, 52, 50, 54],  // Last 5 periods
        last_updated: '2025-12-11T10:30:00Z'
    });
});

// Insights endpoint
app.get('/insights', (req: Request, res: Response) => {
    res.json({
        headline: 'Strategic Execution Gaps Identified',
        summary: 'Three critical areas require immediate attention to improve overall strategy performance',
        insights: [
            {
                id: 1,
                title: 'Resource Allocation Misalignment',
                description: "Current resource distribution doesn't match strategic priorities, with 40% allocated to low-impact initiatives",
                impact: 'high',
                metric_value: 40,
                metric_label: 'Misallocated Resources',
                trend: [35, 38, 42, 40]
            },
            {
                id: 2,
                title: 'Execution Velocity Below Target',
                description: 'Project completion rates are 25% slower than industry benchmarks, affecting time-to-market',
                impact: 'medium',
                metric_value: 25,
                metric_label: 'Velocity Gap',
                trend: [30, 28, 26, 25]
            },
            {
                id: 3,
                title: 'Cross-Functional Alignment Issues',
                description: 'Only 60% of teams report clear understanding of strategic objectives and their role',
                impact: 'high',
                metric_value: 60,
                metric_label: 'Alignment Score',
                trend: [55, 58, 62, 60]
            }
        ],
        navigation: {
            has_previous: false,
            has_next: true,
            current_page: 1,
            total_pages: 3
        }
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
