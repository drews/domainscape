/**
 * t-SNE dimensionality reduction processor
 * Converts high-dimensional TLD feature vectors to 2D coordinates
 */

import TSNE from 'tsne-js';

/**
 * Process TLD data through t-SNE
 * @param {Array} tldData - Array of TLD objects with tld, category, description
 * @param {Function} extractFeatures - Feature extraction function
 * @param {Function} normalizeFeatures - Feature normalization function
 * @param {Object} options - t-SNE configuration options
 * @returns {Array} TLD objects with added x, y coordinates
 */
export function processTSNE(
  tldData,
  extractFeatures,
  normalizeFeatures,
  options = {}
) {
  console.log(`Processing ${tldData.length} TLDs through t-SNE...`);

  // Extract features for all TLDs
  const features = tldData.map(({ tld, category, description }) =>
    extractFeatures(tld, category, description)
  );

  console.log(`Extracted ${features[0].length}-dimensional feature vectors`);

  // Normalize features
  const normalizedFeatures = normalizeFeatures(features);

  // Configure t-SNE
  const tsneConfig = {
    epsilon: options.epsilon || 10,        // Learning rate (default: 10)
    perplexity: options.perplexity || 30,  // Perplexity (default: 30)
    dim: 2,                                // Output dimensions (always 2 for visualization)
    metric: options.metric || 'euclidean', // Distance metric
    ...options
  };

  console.log('t-SNE configuration:', tsneConfig);

  // Initialize t-SNE
  const tsne = new TSNE(tsneConfig);

  // Initialize with normalized features
  tsne.init({
    data: normalizedFeatures,
    type: 'dense'
  });

  // Run t-SNE iterations
  const iterations = options.iterations || 1000;
  console.log(`Running ${iterations} t-SNE iterations...`);

  for (let i = 0; i < iterations; i++) {
    tsne.step();

    // Log progress
    if ((i + 1) % 100 === 0) {
      console.log(`t-SNE iteration ${i + 1}/${iterations}`);
    }
  }

  // Get final solution
  const solution = tsne.getSolution();

  console.log('t-SNE completed, scaling coordinates...');

  // Find bounds for scaling
  const xCoords = solution.map(p => p[0]);
  const yCoords = solution.map(p => p[1]);
  const xMin = Math.min(...xCoords);
  const xMax = Math.max(...xCoords);
  const yMin = Math.min(...yCoords);
  const yMax = Math.max(...yCoords);

  console.log(`Coordinate bounds: x=[${xMin.toFixed(2)}, ${xMax.toFixed(2)}], y=[${yMin.toFixed(2)}, ${yMax.toFixed(2)}]`);

  // Scale to [0, 1000] range for easier visualization
  const scale = 1000;
  const padding = 0.1; // 10% padding

  const xRange = xMax - xMin;
  const yRange = yMax - yMin;
  const xPadding = xRange * padding;
  const yPadding = yRange * padding;

  // Combine TLD data with coordinates
  const result = tldData.map((tld, i) => ({
    ...tld,
    x: ((solution[i][0] - xMin + xPadding) / (xRange + 2 * xPadding)) * scale,
    y: ((solution[i][1] - yMin + yPadding) / (yRange + 2 * yPadding)) * scale,
    features: features[i] // Keep raw features for analysis
  }));

  console.log('t-SNE processing complete');

  return result;
}

/**
 * Calculate clustering metrics for validation
 */
export function calculateClusteringMetrics(processedData) {
  // Group by category
  const categories = {};
  processedData.forEach(tld => {
    if (!categories[tld.category]) {
      categories[tld.category] = [];
    }
    categories[tld.category].push(tld);
  });

  // Calculate within-category distances
  const metrics = {};
  for (const [category, tlds] of Object.entries(categories)) {
    if (tlds.length < 2) continue;

    let totalDist = 0;
    let count = 0;

    for (let i = 0; i < tlds.length; i++) {
      for (let j = i + 1; j < tlds.length; j++) {
        const dx = tlds[i].x - tlds[j].x;
        const dy = tlds[i].y - tlds[j].y;
        totalDist += Math.sqrt(dx * dx + dy * dy);
        count++;
      }
    }

    metrics[category] = {
      count: tlds.length,
      avgDistance: totalDist / count,
      centroid: {
        x: tlds.reduce((sum, t) => sum + t.x, 0) / tlds.length,
        y: tlds.reduce((sum, t) => sum + t.y, 0) / tlds.length
      }
    };
  }

  return metrics;
}

/**
 * Find nearest neighbors for a given TLD
 */
export function findNearestNeighbors(tld, allTlds, k = 5) {
  const distances = allTlds
    .filter(t => t.tld !== tld.tld)
    .map(t => ({
      tld: t,
      distance: Math.sqrt(
        Math.pow(t.x - tld.x, 2) + Math.pow(t.y - tld.y, 2)
      )
    }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, k);

  return distances;
}
