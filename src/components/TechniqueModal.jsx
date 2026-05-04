import React from 'react';
import mitreData from '../data/fullMitreData.json';

export const TechniqueModal = ({ technique, onClose }) => {
  if (!technique) return null;

  const subTechniques = mitreData.techniques.filter(t => t.parentId === technique.id);

  // Split description into paragraphs based on double newlines or after sentences if it's one long block
  const formattedDescription = technique.description
    ? technique.description.split('\n\n').flatMap(p => p.split(/(?<=[.!?])\s+(?=[A-Z])/).slice(0, 10)) // Limit or just use paragraphs
    : [];

  const handleOverlayClick = (e) => {
    if (e.target.className === 'modal-overlay') {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content">
        <div className="modal-header">
          <div className="modal-title-group">
            <span className="modal-tech-id">{technique.id}</span>
            <h2>{technique.name}</h2>
          </div>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <div className="modal-body">
          <div className="modal-section">
            <h3 className="section-title">Technique Description</h3>
            <div className="description-container">
              {technique.description ? (
                technique.description.split('\n\n').map((paragraph, idx) => (
                  <p key={idx} className="description-p">{paragraph}</p>
                ))
              ) : (
                <p>No description available.</p>
              )}
            </div>
          </div>

          {subTechniques.length > 0 && (
            <div className="modal-section">
              <h3 className="section-title">Sub-techniques ({subTechniques.length})</h3>
              <div className="sub-techniques-grid">
                {subTechniques.map(st => (
                  <div key={st.id} className="sub-technique-tag">
                    <span className="st-id">{st.id}</span>
                    <span className="st-name">{st.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="modal-section">
            <h3 className="section-title">Security Mitigations</h3>
            <div className="mitigations-container">
              {technique.mitigations && technique.mitigations.length > 0 ? (
                <ul className="mitigations-list">
                  {technique.mitigations.map((mitigation, idx) => (
                    <li key={idx}>{mitigation}</li>
                  ))}
                </ul>
              ) : (
                <p className="no-data">No specific mitigations listed in the framework.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
