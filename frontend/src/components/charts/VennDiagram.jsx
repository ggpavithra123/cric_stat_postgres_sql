export default function VennDiagram({ data }) {
  // Transform data format for visualization
  // Expected format: [{ sets: ['10k Runs'], size: 12 }, { sets: ['300 Matches'], size: 10 }, { sets: ['10k Runs', '300 Matches'], size: 6 }]
  
  const set1 = data.find(d => d.sets.length === 1 && d.sets[0] === '10k Runs');
  const set2 = data.find(d => d.sets.length === 1 && d.sets[0] === '300 Matches');
  const intersection = data.find(d => d.sets.length === 2);
  
  const set1Size = set1?.size || 0;
  const set2Size = set2?.size || 0;
  const intersectionSize = intersection?.size || 0;
  
  // Calculate positions and sizes for circles
  const centerX = 200;
  const centerY = 150;
  const radius = 80;
  const overlap = intersectionSize > 0 ? 40 : 0;
  
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px', padding: '20px' }}>
      <svg width="400" height="300" style={{ border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#fff' }}>
        {/* Circle 1 - 10k Runs */}
        <circle
          cx={centerX - overlap}
          cy={centerY}
          r={radius}
          fill="#8884d8"
          fillOpacity="0.5"
          stroke="#8884d8"
          strokeWidth="2"
        />
        
        {/* Circle 2 - 300 Matches */}
        <circle
          cx={centerX + overlap}
          cy={centerY}
          r={radius}
          fill="#82ca9d"
          fillOpacity="0.5"
          stroke="#82ca9d"
          strokeWidth="2"
        />
        
        {/* Labels */}
        <text
          x={centerX - overlap - 60}
          y={centerY - radius - 10}
          textAnchor="middle"
          fontSize="12"
          fontWeight="bold"
          fill="#333"
        >
          10k Runs
        </text>
        <text
          x={centerX - overlap - 40}
          y={centerY}
          textAnchor="middle"
          fontSize="14"
          fontWeight="bold"
          fill="#333"
        >
          {set1Size - intersectionSize}
        </text>
        
        <text
          x={centerX + overlap + 60}
          y={centerY - radius - 10}
          textAnchor="middle"
          fontSize="12"
          fontWeight="bold"
          fill="#333"
        >
          300 Matches
        </text>
        <text
          x={centerX + overlap + 40}
          y={centerY}
          textAnchor="middle"
          fontSize="14"
          fontWeight="bold"
          fill="#333"
        >
          {set2Size - intersectionSize}
        </text>
        
        {/* Intersection label */}
        {intersectionSize > 0 && (
          <text
            x={centerX}
            y={centerY + 5}
            textAnchor="middle"
            fontSize="14"
            fontWeight="bold"
            fill="#333"
          >
            {intersectionSize}
          </text>
        )}
        
        {/* Legend */}
        <text
          x={200}
          y={280}
          textAnchor="middle"
          fontSize="12"
          fill="#666"
        >
          Players with both achievements: {intersectionSize}
        </text>
      </svg>
    </div>
  );
}
