import React, { useMemo } from 'react';
import { Activity } from 'lucide-react';
import mitreData from '../data/fullMitreData.json';

export const MatrixHeatmap = ({ scores, onTechniqueClick, showOnlyScored = false }) => {
  // Process scores: map sub-technique scores to their parent techniques
  const aggregatedScores = useMemo(() => {
    const agg = { ...scores };
    mitreData.techniques.forEach(tech => {
      if (tech.isSubtechnique && tech.parentId && scores[tech.id]) {
        agg[tech.parentId] = (agg[tech.parentId] || 0) + scores[tech.id];
      }
    });
    return agg;
  }, [scores]);

  // Determine max score to normalize the heatmap scale (1-5)
  const maxScore = useMemo(() => {
    let max = 0;
    Object.values(aggregatedScores).forEach(v => {
      if (v > max) max = v;
    });
    return max;
  }, [aggregatedScores]);

  const getSeverityClass = (score) => {
    if (!score || score === 0 || maxScore === 0) return 'severity-none';
    const ratio = score / maxScore;
    if (ratio > 0.6) return 'severity-high';
    if (ratio > 0.2) return 'severity-medium';
    return 'severity-low';
  };

  const getTacticClass = (shortname) => {
    return `tactic-header tactic-${shortname || 'default'}`;
  };

  // We only show Parent Techniques in the matrix to keep it clean
  const parentTechniques = useMemo(() => {
    const parents = mitreData.techniques.filter(t => !t.isSubtechnique);
    if (showOnlyScored) {
      return parents.filter(t => (aggregatedScores[t.id] || 0) > 0);
    }
    return parents;
  }, [showOnlyScored, aggregatedScores]);

  // Filter tactics to only show those that have techniques (especially when showOnlyScored is true)
  const visibleTactics = useMemo(() => {
    if (!showOnlyScored) return mitreData.tactics;
    
    return mitreData.tactics.filter(tactic => {
      return parentTechniques.some(tech => tech.tactics && tech.tactics.includes(tactic.shortname));
    });
  }, [showOnlyScored, parentTechniques]);

  return (
    <div className={`matrix-container ${showOnlyScored ? 'filtered-view' : ''}`}>
      {visibleTactics.length === 0 && showOnlyScored ? (
        <div className="no-results-message">
          <Activity size={48} className="no-results-icon" />
          <p>No techniques identified yet.</p>
          <span>Enter a threat report in the Analytics engine to see the mapped matrix.</span>
        </div>
      ) : (
        visibleTactics.map(tactic => {
          // Techniques for this tactic
          const tacticTechniques = parentTechniques.filter(t => t.tactics && t.tactics.includes(tactic.shortname));
          
          if (tacticTechniques.length === 0 && showOnlyScored) return null;

          return (
            <div key={tactic.id} className="tactic-column">
              <div className={getTacticClass(tactic.shortname)}>
                {tactic.name}
              </div>
              {tacticTechniques.map(technique => {
                const score = aggregatedScores[technique.id] || 0;
                return (
                  <div 
                    key={technique.id} 
                    className={`technique-cell ${getSeverityClass(score)}`}
                    onClick={() => onTechniqueClick(technique)}
                    title={`Score: ${score.toFixed(2)}`}
                  >
                    <div className="technique-id">{technique.id}</div>
                    <div className="technique-name">{technique.name}</div>
                  </div>
                )
              })}
            </div>
          );
        })
      )}
    </div>
  );
};
