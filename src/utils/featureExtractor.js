/**
 * Advanced feature extraction for TLD semantic analysis
 * Generates multi-dimensional feature vectors capturing linguistic,
 * semantic, and computational characteristics
 */

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u']);
const CONSONANTS = new Set('bcdfghjklmnpqrstvwxyz'.split(''));

/**
 * Calculate character diversity using Shannon entropy
 */
function calculateEntropy(str) {
  const freq = {};
  for (const char of str) {
    freq[char] = (freq[char] || 0) + 1;
  }

  let entropy = 0;
  const len = str.length;
  for (const count of Object.values(freq)) {
    const p = count / len;
    entropy -= p * Math.log2(p);
  }

  return entropy;
}

/**
 * Generate phonetic complexity score
 */
function phoneticComplexity(str) {
  let score = 0;

  // Consonant clusters
  for (let i = 0; i < str.length - 1; i++) {
    if (CONSONANTS.has(str[i]) && CONSONANTS.has(str[i + 1])) {
      score += 1;
    }
  }

  // Vowel-consonant transitions
  for (let i = 0; i < str.length - 1; i++) {
    const curr = str[i];
    const next = str[i + 1];
    if ((VOWELS.has(curr) && CONSONANTS.has(next)) ||
        (CONSONANTS.has(curr) && VOWELS.has(next))) {
      score += 0.5;
    }
  }

  return score / Math.max(str.length - 1, 1);
}

/**
 * Calculate position-weighted character values
 */
function positionWeightedValue(str) {
  let value = 0;
  for (let i = 0; i < str.length; i++) {
    const charCode = str.charCodeAt(i) - 97; // Normalize to 0-25
    const weight = 1 / (i + 1); // Earlier positions have higher weight
    value += charCode * weight;
  }
  return value;
}

/**
 * Generate trigonometric embeddings for periodic patterns
 */
function trigonometricEmbeddings(str, numFeatures = 4) {
  const embeddings = [];
  const baseValue = positionWeightedValue(str);

  for (let i = 0; i < numFeatures; i++) {
    const freq = (i + 1) * Math.PI;
    embeddings.push(Math.sin(baseValue * freq));
    embeddings.push(Math.cos(baseValue * freq));
  }

  return embeddings;
}

/**
 * Category encoding with semantic similarity
 */
const CATEGORY_VECTORS = {
  'commercial': [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  'technology': [0.3, 0.7, 0, 0, 0, 0, 0, 0, 0, 0],
  'education': [0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
  'government': [0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
  'military': [0, 0, 0, 0.5, 0.5, 0, 0, 0, 0, 0],
  'organization': [0.2, 0, 0.2, 0, 0, 0.6, 0, 0, 0, 0],
  'network': [0, 0.6, 0, 0, 0, 0, 0.4, 0, 0, 0],
  'international': [0, 0, 0, 0.3, 0, 0, 0, 0.7, 0, 0],
  'finance': [0.5, 0.1, 0, 0, 0, 0, 0, 0, 0.4, 0],
  'media': [0.2, 0.2, 0, 0, 0, 0, 0, 0, 0, 0.6],
  'creative': [0, 0.1, 0.1, 0, 0, 0, 0, 0, 0, 0.8],
  'lifestyle': [0.1, 0, 0, 0, 0, 0, 0, 0, 0, 0.2],
  'health': [0, 0.1, 0.3, 0, 0, 0, 0, 0, 0, 0],
  'community': [0, 0.2, 0, 0, 0, 0.5, 0, 0, 0, 0.3],
  'professional': [0.4, 0, 0.2, 0, 0, 0, 0, 0, 0.4, 0],
  'property': [0.6, 0, 0, 0, 0, 0, 0, 0, 0.4, 0],
  'research': [0, 0.3, 0.7, 0, 0, 0, 0, 0, 0, 0],
  'travel': [0.3, 0, 0, 0, 0, 0, 0, 0.3, 0, 0],
  'food': [0.2, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  'sports': [0.1, 0, 0, 0, 0, 0.3, 0, 0, 0, 0.3],
  'entertainment': [0.1, 0.1, 0, 0, 0, 0, 0, 0, 0, 0.5],
  'geographic': [0, 0, 0, 0.2, 0, 0, 0, 0.8, 0, 0],
  'generic': [0.5, 0.5, 0, 0, 0, 0, 0, 0, 0, 0],
  'personal': [0, 0, 0, 0, 0, 0.5, 0, 0, 0, 0],
  'automotive': [0.4, 0.2, 0, 0, 0, 0, 0, 0, 0.4, 0],
  'luxury': [0.3, 0, 0, 0, 0, 0, 0, 0, 0.7, 0],
  'country': [0, 0, 0, 0.4, 0, 0, 0, 0.6, 0, 0],
};

/**
 * Extract comprehensive feature vector from TLD
 */
export function extractFeatures(tld, category, description) {
  const features = [];

  // Basic linguistic features
  features.push(tld.length); // Length
  features.push(tld.length * tld.length); // Length squared (non-linear)

  // Vowel/consonant composition
  const vowelCount = [...tld].filter(c => VOWELS.has(c)).length;
  const consonantCount = [...tld].filter(c => CONSONANTS.has(c)).length;
  features.push(vowelCount / tld.length); // Vowel ratio
  features.push(consonantCount / tld.length); // Consonant ratio
  features.push(vowelCount - consonantCount); // Vowel-consonant difference

  // Character diversity
  features.push(calculateEntropy(tld)); // Shannon entropy
  features.push(new Set(tld).size / tld.length); // Unique char ratio

  // Phonetic complexity
  features.push(phoneticComplexity(tld));

  // Position-weighted features
  features.push(positionWeightedValue(tld));
  features.push(positionWeightedValue(tld) / tld.length); // Normalized

  // First and last character features
  features.push(tld.charCodeAt(0) - 97); // First char value
  features.push(tld.charCodeAt(tld.length - 1) - 97); // Last char value

  // Trigonometric embeddings (8 features)
  features.push(...trigonometricEmbeddings(tld, 4));

  // Category semantic vector (10 features)
  const categoryVector = CATEGORY_VECTORS[category] ||
    new Array(10).fill(0).map(() => Math.random() * 0.1);
  features.push(...categoryVector);

  // Description-based features
  if (description) {
    features.push(description.length / 10); // Normalized description length
    features.push(description.split(' ').length); // Word count

    // Semantic indicators
    features.push(description.toLowerCase().includes('tech') ? 1 : 0);
    features.push(description.toLowerCase().includes('business') ? 1 : 0);
    features.push(description.toLowerCase().includes('service') ? 1 : 0);
  } else {
    features.push(0, 0, 0, 0, 0);
  }

  // Hash-based probabilistic features for additional variation
  let hash = 0;
  for (let i = 0; i < tld.length; i++) {
    hash = ((hash << 5) - hash) + tld.charCodeAt(i);
    hash = hash & hash; // Convert to 32-bit integer
  }
  features.push(Math.abs(Math.sin(hash)) * 10); // Pseudo-random stable feature
  features.push(Math.abs(Math.cos(hash * 2)) * 10);

  return features;
}

/**
 * Normalize feature vectors using z-score normalization
 */
export function normalizeFeatures(featureVectors) {
  const numFeatures = featureVectors[0].length;
  const normalized = featureVectors.map(v => [...v]);

  // Calculate mean and std dev for each feature
  for (let i = 0; i < numFeatures; i++) {
    const values = featureVectors.map(v => v[i]);
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const variance = values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / values.length;
    const stdDev = Math.sqrt(variance);

    // Normalize
    for (let j = 0; j < normalized.length; j++) {
      normalized[j][i] = stdDev > 0 ? (normalized[j][i] - mean) / stdDev : 0;
    }
  }

  return normalized;
}

/**
 * Calculate pairwise distances for validation
 */
export function calculatePairwiseDistances(featureVectors) {
  const n = featureVectors.length;
  const distances = [];

  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const v1 = featureVectors[i];
      const v2 = featureVectors[j];

      const dist = Math.sqrt(
        v1.reduce((sum, val, idx) => sum + Math.pow(val - v2[idx], 2), 0)
      );

      distances.push(dist);
    }
  }

  return distances;
}
