import React from 'react';
import Layout from "@/components/Layout";
const HistoryLab: React.FC = () => {
    return (
        <Layout>
        <div style={{ padding: '2rem' }}>
            <h1>SST-Lab History</h1>
            <p>
                Welcome to the SST-Lab history page. Here you can view your past lab activities and results.
            </p>
            <p>
                This section is currently under development. We are working hard to bring you a comprehensive history of your lab activities.   
            </p>
            <div style={{ marginTop: '2rem', color: '#888' }}>
                No history records found.
            </div>
        </div>
        </Layout>
    );
};

export default HistoryLab;