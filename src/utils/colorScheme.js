/**
 * Color scheme for TLD categories
 * Using a perceptually distinct color palette
 */

export const categoryColors = {
  technology: '#3b82f6',      // Blue
  commercial: '#10b981',      // Green
  finance: '#f59e0b',         // Amber
  media: '#ec4899',           // Pink
  creative: '#a855f7',        // Purple
  education: '#06b6d4',       // Cyan
  health: '#84cc16',          // Lime
  government: '#6366f1',      // Indigo
  travel: '#14b8a6',          // Teal
  food: '#f97316',            // Orange
  sports: '#ef4444',          // Red
  property: '#8b5cf6',        // Violet
  automotive: '#64748b',      // Slate
  luxury: '#fbbf24',          // Yellow
  community: '#22c55e',       // Emerald
  professional: '#0ea5e9',    // Sky
  geographic: '#78716c',      // Stone
  generic: '#9ca3af',         // Gray
  personal: '#fb923c',        // Orange-light
  country: '#94a3b8',         // Slate-light
  brand: '#cbd5e1',           // Slate-lighter
  idn: '#e2e8f0',            // Slate-lightest
};

/**
 * Get color for a category with fallback
 */
export function getCategoryColor(category) {
  return categoryColors[category] || '#9ca3af';
}

/**
 * Get all unique categories from TLD data
 */
export function getUniqueCategories(tldData) {
  const categories = new Set(tldData.map(t => t.category));
  return Array.from(categories).sort();
}

/**
 * Generate legend data
 */
export function generateLegendData(tldData) {
  const categoryCounts = {};
  tldData.forEach(({ category }) => {
    categoryCounts[category] = (categoryCounts[category] || 0) + 1;
  });

  return Object.entries(categoryCounts)
    .map(([category, count]) => ({
      category,
      count,
      color: getCategoryColor(category),
      label: category.charAt(0).toUpperCase() + category.slice(1)
    }))
    .sort((a, b) => b.count - a.count);
}
