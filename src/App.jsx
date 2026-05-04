import React, { useState } from 'react';
import { Activity, Shield, LayoutDashboard, Search, Trash2 } from 'lucide-react';
import { TextInputArea } from './components/TextInputArea';
import { MatrixHeatmap } from './components/MatrixHeatmap';
import { TechniqueModal } from './components/TechniqueModal';
import { ThreatDashboard } from './components/ThreatDashboard';
import { analyzeText } from './utils/mapperLogic';
import './App.css';

function App() {
  const [scores, setScores] = useState({});
  const [selectedTechnique, setSelectedTechnique] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeView, setActiveView] = useState('home'); // 'home' or 'analytics'

  const handleAnalyze = (text) => {
    if (!text.trim()) {
      setScores({});
      return;
    }
    
    setIsAnalyzing(true);
    // Add a slight delay to simulate processing and give UI feedback
    setTimeout(() => {
      const newScores = analyzeText(text);
      setScores(newScores);
      setIsAnalyzing(false);
    }, 300);
  };

  const handleClear = () => {
    setScores({});
  };

  return (
    <div className="app-container">
      <aside className="app-sidebar">
        <div className="sidebar-logo">
          <Activity className="sidebar-accent" size={24} />
        </div>
        <nav className="sidebar-nav">
          <button 
            className={`nav-item ${activeView === 'home' ? 'active' : ''}`}
            onClick={() => setActiveView('home')}
            title="Home - Full Matrix"
          >
            <LayoutDashboard size={20} />
          </button>
          <button 
            className={`nav-item ${activeView === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveView('analytics')}
            title="Analytics - Threat Engine"
          >
            <Search size={20} />
          </button>
        </nav>
      </aside>

      <div className="main-wrapper">
        <header className="app-header">
          <div className="header-logo">
            <h1>TTP Matrix Mapper <span className="view-badge">{activeView.toUpperCase()}</span></h1>
          </div>
          <div className="metric-cards-container">
            <div className="metric-card">
              <Shield size={14} className="stat-icon purple" />
              <div className="metric-label">Techniques</div>
              <div className="metric-value">697</div>
            </div>
            <div className="metric-card">
              <LayoutDashboard size={14} className="stat-icon" style={{color: 'var(--severity-high)'}} />
              <div className="metric-label">Tactics</div>
              <div className="metric-value">15</div>
            </div>
          </div>
        </header>
        
        <main className={`main-content ${activeView === 'analytics' && !isAnalyzing && Object.keys(scores).length === 0 ? 'centered-engine' : ''}`}>
          {activeView === 'home' ? (
            <section className="full-panel">
              <div className="panel-header">
                <div className="panel-header-titles">
                  <span className="subtle-label">ATT&CK Map</span>
                  <h2>MITRE ATT&CK Matrix Heatmap</h2>
                </div>
              </div>
              <MatrixHeatmap 
                scores={scores} 
                onTechniqueClick={setSelectedTechnique} 
              />
            </section>
          ) : (
            <>
              <aside className="left-panel">
                <TextInputArea onAnalyze={handleAnalyze} />
                
                <div className="sidebar-actions">
                  <button className="clear-btn" onClick={handleClear}>
                    <Trash2 size={16} /> Clear Analysis
                  </button>
                </div>

                <ThreatDashboard scores={scores} />
                
              </aside>
              
              {(isAnalyzing || Object.keys(scores).length > 0) && (
                <section className="right-panel">
                  <div className="panel-header">
                    <div className="panel-header-titles">
                      <span className="subtle-label">Mapped Tactics</span>
                      <h2>Detected Attack Vectors</h2>
                    </div>
                    {Object.keys(scores).length > 0 && (
                      <div className="metric-card highlight">
                        <div className="metric-value">{Object.keys(scores).length}</div>
                        <div className="metric-label">TTPs Found</div>
                      </div>
                    )}
                  </div>
                  
                  {isAnalyzing ? (
                    <div className="loading-overlay">
                      <div className="scanner-line"></div>
                      <p>ANALYZING ATTACK VECTORS...</p>
                    </div>
                  ) : (
                    <MatrixHeatmap 
                      scores={scores} 
                      onTechniqueClick={setSelectedTechnique} 
                      showOnlyScored={true}
                    />
                  )}
                </section>
              )}
            </>
          )}
        </main>
        <footer className="app-footer">
          <p>Cybersecurity Threat Intelligence Dashboard &copy; 2024 | Data Source: MITRE ATT&CK STIX 2.1</p>
        </footer>
      </div>

      <TechniqueModal 
        technique={selectedTechnique} 
        onClose={() => setSelectedTechnique(null)} 
      />
    </div>
  );
}

export default App;
