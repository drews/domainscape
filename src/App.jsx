import React, { useState, useEffect } from 'react';
import TLDVisualization from './components/TLDVisualization';
import Legend from './components/Legend';
import { completeTLDs } from './data/tlds-complete';
import { extractFeatures, normalizeFeatures } from './utils/featureExtractor';
import { processTSNE, calculateClusteringMetrics } from './utils/tsneProcessor';
import './App.css';

function App() {
  const [processedData, setProcessedData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState('');
  const [metrics, setMetrics] = useState(null);

  useEffect(() => {
    // Process TLDs on mount
    const processTLDs = async () => {
      try {
        setProgress('Extracting features...');

        // Run t-SNE in a timeout to allow UI to update
        setTimeout(() => {
          try {
            const result = processTSNE(
              completeTLDs,
              extractFeatures,
              normalizeFeatures,
              {
                epsilon: 10,
                perplexity: 30,
                iterations: 1000
              }
            );

            setProgress('Calculating metrics...');

            const clusteringMetrics = calculateClusteringMetrics(result);

            setProcessedData(result);
            setMetrics(clusteringMetrics);
            setLoading(false);
            setProgress('');
          } catch (error) {
            console.error('Error processing t-SNE:', error);
            setProgress('Error processing data. See console for details.');
            setLoading(false);
          }
        }, 100);
      } catch (error) {
        console.error('Error:', error);
        setProgress('Error loading data. See console for details.');
        setLoading(false);
      }
    };

    processTLDs();
  }, []);

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">DomainScape</h1>
        <p className="subtitle">
          Semantic Visualization of Top-Level Domains using t-SNE
        </p>
      </header>

      {loading ? (
        <div className="loading">
          <div className="spinner" />
          <div className="loading-text">{progress || 'Processing...'}</div>
          <div className="loading-subtext">
            Analyzing {completeTLDs.length} TLDs with multi-dimensional feature extraction
          </div>
        </div>
      ) : processedData ? (
        <>
          <div className="visualization-container">
            <TLDVisualization data={processedData} width={1200} height={800} />
          </div>

          <div className="content-container">
            <Legend data={processedData} />

            {metrics && (
              <div className="metrics">
                <h3 className="metrics-title">Clustering Analysis</h3>
                <div className="metrics-grid">
                  {Object.entries(metrics)
                    .sort((a, b) => b[1].count - a[1].count)
                    .slice(0, 10)
                    .map(([category, data]) => (
                      <div key={category} className="metric-card">
                        <div className="metric-label">
                          {category.charAt(0).toUpperCase() + category.slice(1)}
                        </div>
                        <div className="metric-value">
                          {data.count} TLDs
                        </div>
                        <div className="metric-subvalue">
                          Avg distance: {data.avgDistance.toFixed(1)}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            <div className="about">
              <h3 className="about-title">About This Visualization</h3>
              <div className="about-content">
                <p>
                  This visualization uses <strong>t-SNE</strong> (t-Distributed Stochastic Neighbor Embedding)
                  to map {completeTLDs.length} top-level domains from a high-dimensional feature space
                  into 2D coordinates, revealing semantic relationships and hidden patterns.
                </p>

                <h4>Feature Extraction</h4>
                <ul>
                  <li><strong>Linguistic:</strong> Length, vowel/consonant composition, entropy, phonetic complexity</li>
                  <li><strong>Semantic:</strong> Category embeddings, description analysis, thematic indicators</li>
                  <li><strong>Computational:</strong> Position-weighted values, trigonometric embeddings, hash-based features</li>
                </ul>

                <h4>How to Explore</h4>
                <ul>
                  <li>TLDs with similar semantic meaning cluster together</li>
                  <li>Use mouse wheel to zoom in/out, drag to pan</li>
                  <li>Click on points to see details, search by name, or filter by category</li>
                  <li>Colors represent different semantic categories</li>
                </ul>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="error">
          Failed to process data. Please check the console for errors.
        </div>
      )}

      <footer className="footer">
        <p>
          Data source:{' '}
          <a
            href="https://data.iana.org/TLD/tlds-alpha-by-domain.txt"
            target="_blank"
            rel="noopener noreferrer"
          >
            IANA TLD Database
          </a>
        </p>
        <p>Built with React, D3.js, and t-SNE</p>
      </footer>
    </div>
  );
}

export default App;
