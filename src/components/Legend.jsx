import React from 'react';
import { generateLegendData } from '../utils/colorScheme';

const Legend = ({ data }) => {
  const legendData = generateLegendData(data);

  return (
    <div style={{
      background: '#1e293b',
      border: '1px solid #475569',
      borderRadius: '8px',
      padding: '20px',
      marginTop: '20px'
    }}>
      <h3 style={{
        color: '#e2e8f0',
        fontSize: '18px',
        fontWeight: '600',
        marginBottom: '16px',
        marginTop: 0
      }}>
        Category Legend
      </h3>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
        gap: '12px'
      }}>
        {legendData.map(({ category, count, color, label }) => (
          <div
            key={category}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <div style={{
              width: '16px',
              height: '16px',
              borderRadius: '50%',
              background: color,
              flexShrink: 0
            }} />
            <div style={{ color: '#e2e8f0', fontSize: '14px', flex: 1 }}>
              {label}
            </div>
            <div style={{
              color: '#64748b',
              fontSize: '12px',
              fontWeight: '600'
            }}>
              {count}
            </div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: '16px',
        paddingTop: '16px',
        borderTop: '1px solid #334155',
        color: '#64748b',
        fontSize: '12px'
      }}>
        Total TLDs: <span style={{ color: '#e2e8f0', fontWeight: '600' }}>
          {data.length}
        </span>
      </div>
    </div>
  );
};

export default Legend;
