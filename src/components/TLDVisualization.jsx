import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { getCategoryColor } from '../utils/colorScheme';

const TLDVisualization = ({ data, width = 1200, height = 800 }) => {
  const svgRef = useRef(null);
  const [selectedTLD, setSelectedTLD] = useState(null);
  const [hoveredTLD, setHoveredTLD] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    if (!data || data.length === 0 || !svgRef.current) return;

    // Clear previous visualization
    d3.select(svgRef.current).selectAll('*').remove();

    // Create SVG with zoom capability
    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .style('background', '#0f172a')
      .style('border-radius', '8px');

    // Create container for zoom
    const g = svg.append('g');

    // Setup zoom behavior
    const zoom = d3.zoom()
      .scaleExtent([0.5, 10])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
      });

    svg.call(zoom);

    // Create scales
    const xScale = d3.scaleLinear()
      .domain([0, 1000])
      .range([50, width - 50]);

    const yScale = d3.scaleLinear()
      .domain([0, 1000])
      .range([height - 50, 50]);

    // Filter data based on search and category
    let filteredData = data;
    if (searchTerm) {
      filteredData = filteredData.filter(d =>
        d.tld.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (selectedCategory) {
      filteredData = filteredData.filter(d => d.category === selectedCategory);
    }

    // Create circles for each TLD
    const circles = g.selectAll('circle')
      .data(filteredData)
      .enter()
      .append('circle')
      .attr('cx', d => xScale(d.x))
      .attr('cy', d => yScale(d.y))
      .attr('r', 4)
      .attr('fill', d => getCategoryColor(d.category))
      .attr('opacity', 0.7)
      .attr('stroke', '#fff')
      .attr('stroke-width', 0.5)
      .style('cursor', 'pointer')
      .on('mouseover', function(event, d) {
        d3.select(this)
          .attr('r', 8)
          .attr('opacity', 1)
          .attr('stroke-width', 2);
        setHoveredTLD(d);
      })
      .on('mouseout', function(event, d) {
        if (!selectedTLD || selectedTLD.tld !== d.tld) {
          d3.select(this)
            .attr('r', 4)
            .attr('opacity', 0.7)
            .attr('stroke-width', 0.5);
        }
        setHoveredTLD(null);
      })
      .on('click', function(event, d) {
        // Reset previous selection
        circles.attr('r', 4).attr('opacity', 0.7).attr('stroke-width', 0.5);

        // Highlight selected
        d3.select(this)
          .attr('r', 10)
          .attr('opacity', 1)
          .attr('stroke-width', 3);

        setSelectedTLD(d);
      });

    // Add labels for prominent TLDs (sample every Nth TLD to avoid clutter)
    const labelData = filteredData.filter((_, i) => {
      // Show labels for: popular TLDs, or every 30th TLD
      const popular = ['com', 'org', 'net', 'edu', 'gov', 'io', 'ai', 'app', 'dev'];
      return popular.includes(_.tld) || i % 30 === 0;
    });

    g.selectAll('text.label')
      .data(labelData)
      .enter()
      .append('text')
      .attr('class', 'label')
      .attr('x', d => xScale(d.x))
      .attr('y', d => yScale(d.y) - 10)
      .attr('text-anchor', 'middle')
      .attr('font-size', '10px')
      .attr('fill', '#e2e8f0')
      .attr('opacity', 0.6)
      .text(d => `.${d.tld}`)
      .style('pointer-events', 'none');

    // Animation: fade in circles
    circles
      .attr('opacity', 0)
      .transition()
      .duration(1000)
      .delay((d, i) => i * 2)
      .attr('opacity', 0.7);

  }, [data, width, height, searchTerm, selectedCategory]);

  // Get unique categories for filter
  const categories = data ? [...new Set(data.map(d => d.category))].sort() : [];

  return (
    <div style={{ position: 'relative' }}>
      {/* Controls */}
      <div style={{
        position: 'absolute',
        top: 20,
        left: 20,
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
      }}>
        <input
          type="text"
          placeholder="Search TLDs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: '8px 12px',
            borderRadius: '6px',
            border: '1px solid #475569',
            background: '#1e293b',
            color: '#e2e8f0',
            fontSize: '14px',
            width: '200px'
          }}
        />
        <select
          value={selectedCategory || ''}
          onChange={(e) => setSelectedCategory(e.target.value || null)}
          style={{
            padding: '8px 12px',
            borderRadius: '6px',
            border: '1px solid #475569',
            background: '#1e293b',
            color: '#e2e8f0',
            fontSize: '14px',
            width: '224px'
          }}
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Info panel */}
      {(hoveredTLD || selectedTLD) && (
        <div style={{
          position: 'absolute',
          top: 20,
          right: 20,
          background: '#1e293b',
          border: '1px solid #475569',
          borderRadius: '8px',
          padding: '16px',
          minWidth: '250px',
          maxWidth: '350px',
          color: '#e2e8f0',
          zIndex: 10
        }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>
            .{(selectedTLD || hoveredTLD).tld}
          </div>
          <div style={{ fontSize: '14px', marginBottom: '4px' }}>
            <span style={{ color: '#94a3b8' }}>Category:</span>{' '}
            <span style={{
              color: getCategoryColor((selectedTLD || hoveredTLD).category),
              fontWeight: '600'
            }}>
              {(selectedTLD || hoveredTLD).category}
            </span>
          </div>
          <div style={{ fontSize: '14px', marginBottom: '8px' }}>
            <span style={{ color: '#94a3b8' }}>Position:</span>{' '}
            ({Math.round((selectedTLD || hoveredTLD).x)}, {Math.round((selectedTLD || hoveredTLD).y)})
          </div>
          <div style={{ fontSize: '12px', color: '#64748b', marginTop: '12px' }}>
            {(selectedTLD || hoveredTLD).description}
          </div>
        </div>
      )}

      {/* SVG Canvas */}
      <svg ref={svgRef} />

      {/* Instructions */}
      <div style={{
        position: 'absolute',
        bottom: 20,
        left: 20,
        background: '#1e293b',
        border: '1px solid #475569',
        borderRadius: '8px',
        padding: '12px 16px',
        color: '#94a3b8',
        fontSize: '12px',
        zIndex: 10
      }}>
        <div>🔍 Scroll to zoom • Drag to pan • Click dots for details</div>
      </div>
    </div>
  );
};

export default TLDVisualization;
