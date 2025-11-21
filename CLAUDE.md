# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

DomainScape is an advanced semantic visualization tool for top-level domains (TLDs) using t-SNE dimensionality reduction and D3.js. It transforms high-dimensional TLD feature vectors into an interactive 2D scatter plot revealing semantic relationships between domains.

## Development Commands

```bash
# Install dependencies
npm install

# Start development server (runs on http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm preview

# Lint code
npm run lint
```

## Architecture

### Data Flow Pipeline

1. **TLD Data Source** (`src/data/tlds-complete.js`): Array of TLD objects with `tld`, `category`, and `description` properties
2. **Feature Extraction** (`src/utils/featureExtractor.js`): Converts TLD strings into 40+ dimensional feature vectors
3. **Normalization**: Z-score normalization across all feature dimensions
4. **t-SNE Processing** (`src/utils/tsneProcessor.js`): Reduces high-dimensional features to 2D coordinates
5. **Visualization** (`src/components/TLDVisualization.jsx`): D3.js interactive scatter plot with zoom/pan

### Feature Engineering (`src/utils/featureExtractor.js`)

The feature extraction system generates multi-dimensional vectors from three categories:

- **Linguistic features**: Length (linear and squared), vowel/consonant ratios, Shannon entropy, character diversity, phonetic complexity, position-weighted character values
- **Semantic features**: Category embeddings (10-dimensional vectors with semantic similarity), description analysis (length, word count, keyword detection)
- **Computational features**: Trigonometric embeddings (8 dimensions using sin/cos of position-weighted values), hash-based probabilistic features for stable variation

Category vectors use overlapping embeddings to encode semantic relationships (e.g., 'technology' and 'commercial' share features, 'military' and 'government' are related).

### t-SNE Configuration (`src/utils/tsneProcessor.js`)

The dimensionality reduction uses these default parameters:
- **epsilon**: 10 (learning rate)
- **perplexity**: 30 (balances local vs global structure)
- **iterations**: 1000
- **metric**: euclidean distance
- **output scaling**: Coordinates normalized to [0, 1000] with 10% padding

### Visualization System (`src/components/TLDVisualization.jsx`)

Built with D3.js v7, featuring:
- **Zoom/pan**: D3 zoom behavior with scale extent [0.5, 10]
- **Interactive elements**: Hover highlights, click selection, search filtering, category filtering
- **Performance optimization**: Selective label rendering (popular TLDs + every 30th point)
- **Color coding**: 20+ distinct perceptually-separated colors by category

### State Management

React hooks manage application state:
- `App.jsx` handles t-SNE processing lifecycle, loading states, and progress tracking
- `TLDVisualization.jsx` manages interaction state (selected TLD, hovered TLD, search term, category filter)

## Key Technical Decisions

### Why t-SNE Over PCA/UMAP
t-SNE preserves local neighborhood structure better than PCA for semantic clustering, making related TLDs appear closer in 2D space.

### Feature Normalization
Z-score normalization prevents features with larger magnitudes (like description length) from dominating the distance calculations.

### Async Processing Pattern
t-SNE computation runs in a setTimeout to allow UI updates (progress indicator) before the blocking computation starts. This is a temporary solution; for production consider Web Workers.

### Color Scheme
Uses Tailwind CSS color palette values for consistency with modern web design, ensuring sufficient contrast against dark background (#0f172a).

## Data Schema

### TLD Object Structure
```javascript
{
  tld: string,           // Domain without leading dot (e.g., "com")
  category: string,      // Semantic category (e.g., "commercial", "technology")
  description: string,   // Human-readable description
  x: number,            // t-SNE x-coordinate (0-1000)
  y: number,            // t-SNE y-coordinate (0-1000)
  features: number[]    // Raw feature vector (preserved for analysis)
}
```

## Performance Considerations

- The t-SNE algorithm is computationally expensive (O(n²) complexity)
- Current implementation processes ~1500 TLDs in ~2-3 seconds
- All processing happens client-side on initial mount
- D3 rendering is optimized with selective labeling to avoid canvas clutter

## Dependencies

- **React 18**: UI framework with hooks
- **D3.js 7**: Visualization and DOM manipulation
- **tsne-js**: Pure JavaScript t-SNE implementation
- **Vite**: Build tool and dev server
