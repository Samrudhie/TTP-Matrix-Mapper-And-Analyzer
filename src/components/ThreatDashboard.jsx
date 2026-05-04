import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';
import mitreData from '../data/fullMitreData.json';

export const ThreatDashboard = ({ scores }) => {
  const chartData = useMemo(() => {
    if (!scores || Object.keys(scores).length === 0) return [];

    const tacticScores = {};
    mitreData.tactics.forEach(t => tacticScores[t.name] = 0);

    mitreData.techniques.forEach(tech => {
      const score = scores[tech.id];
      if (score && tech.tactics) {
        tech.tactics.forEach(tacticShortname => {
          const tactic = mitreData.tactics.find(t => t.shortname === tacticShortname);
          if (tactic) {
            tacticScores[tactic.name] += score;
          }
        });
      }
    });

    const sortedData = Object.entries(tacticScores)
      .map(([name, score]) => ({ name, score }))
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    const totalScore = sortedData.reduce((sum, item) => sum + item.score, 0);
    
    return sortedData.map(item => ({
      ...item,
      percentage: totalScore > 0 ? ((item.score / totalScore) * 100).toFixed(0) + '%' : '0%'
    }));
  }, [scores]);

  if (chartData.length === 0) return null;

  return (
    <div className="dashboard-section">
      <h3>Top Identified Tactics</h3>
      <div style={{ width: '100%', height: '220px', position: 'relative' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={chartData} 
            layout="vertical" 
            margin={{ top: 5, right: 40, left: 10, bottom: 5 }}
            barCategoryGap="30%"
          >
            <XAxis type="number" hide domain={[0, 'dataMax + 2']} />
            <YAxis 
              dataKey="name" 
              type="category" 
              width={110} 
              tick={{fill: 'var(--text-secondary)', fontSize: 10}}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              cursor={{fill: 'rgba(255,255,255,0.03)'}}
              contentStyle={{ 
                backgroundColor: 'var(--panel-bg)', 
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                fontSize: '11px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
              }}
              itemStyle={{ color: 'var(--accent-purple)' }}
              labelStyle={{ color: 'var(--text-primary)', marginBottom: '4px', fontWeight: 'bold' }}
              isAnimationActive={false}
            />
            <Bar 
              dataKey="score" 
              radius={[3, 3, 3, 3]}
              barSize={6}
              isAnimationActive={false}
            >
              {chartData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={index === 0 ? 'var(--severity-high)' : index === 1 ? 'var(--accent-purple)' : 'var(--text-dimmed)'} 
                />
              ))}
              <LabelList 
                dataKey="percentage" 
                position="right" 
                style={{ fill: 'var(--text-muted)', fontSize: '10px', fontWeight: 'bold' }} 
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
