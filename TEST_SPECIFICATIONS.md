# DomainScape Test Specifications

## Overview
This document defines the functional and visual specifications for DomainScape that drive our automated testing and iterative improvement process.

## Visual Specifications

### VS-1: Initial Load State
**Given** the application starts
**When** the page loads
**Then** it should display:
- Loading spinner with progress text
- "Processing..." or feature extraction progress message
- Count of TLDs being analyzed

**Screenshot**: `initial-load.png`

### VS-2: Visualization Rendered
**Given** t-SNE processing completes
**When** the visualization renders
**Then** it should display:
- SVG canvas with dark background (#0f172a)
- Colored dots representing TLDs
- Labels for popular TLDs (com, org, net, edu, gov, io, ai, app, dev)
- Search input box (top-left)
- Category filter dropdown (top-left)
- Instructions panel (bottom-left)

**Screenshot**: `visualization-complete.png`

### VS-3: Color Distribution
**Given** the visualization is rendered
**Then** multiple distinct colors should be visible representing different categories
**Expected**: At least 10 different category colors visible in the scatter plot

**Screenshot**: `color-distribution.png`

### VS-4: Cluster Formation
**Given** t-SNE has completed 1000 iterations
**Then** TLDs with similar categories should form visible clusters
**Expected**: Similar-colored dots should appear in proximity to each other

**Screenshot**: `clustering-analysis.png`

## Functional Specifications

### FS-1: Search Functionality
**Given** the visualization is loaded
**When** user types "com" in search box
**Then** only matching TLDs should be visible
**And** other TLDs should be filtered out

**Test**: Search filtering works correctly

### FS-2: Category Filter
**Given** the visualization is loaded
**When** user selects "commercial" from category dropdown
**Then** only commercial TLDs should be visible
**And** legend should update accordingly

**Test**: Category filtering works correctly

### FS-3: Hover Interaction
**Given** the visualization is loaded
**When** user hovers over a TLD dot
**Then** the dot should enlarge (r=8)
**And** an info panel should appear showing TLD details
**And** the dot should return to normal size on mouse out

**Test**: Hover interactions work correctly

### FS-4: Click Selection
**Given** the visualization is loaded
**When** user clicks a TLD dot
**Then** the dot should be highlighted (r=10, stroke-width=3)
**And** the info panel should remain visible
**And** the selection should persist until another TLD is clicked

**Test**: Click selection works correctly

### FS-5: Zoom Interaction
**Given** the visualization is loaded
**When** user scrolls mouse wheel
**Then** the visualization should zoom in/out
**And** zoom should be constrained between 0.5x and 10x

**Test**: Zoom functionality works correctly

### FS-6: Pan Interaction
**Given** the visualization is loaded and zoomed
**When** user drags on the canvas
**Then** the visualization should pan
**And** maintain the current zoom level

**Test**: Pan functionality works correctly

## Performance Specifications

### PS-1: Initial Load Time
**Given** the application starts
**When** t-SNE processing begins
**Then** it should complete within 5 seconds for ~1500 TLDs
**Measurement**: Time from mount to setLoading(false)

### PS-2: Render Performance
**Given** the visualization data is ready
**When** rendering the scatter plot
**Then** all dots should render within 2 seconds
**Measurement**: Time for D3 to complete initial render

### PS-3: Interaction Responsiveness
**Given** the visualization is rendered
**When** user interacts (hover, click, search, filter)
**Then** response time should be < 100ms
**Measurement**: Time from event to visual update

## Data Quality Specifications

### DQ-1: Feature Vector Completeness
**Given** TLD data is being processed
**When** features are extracted
**Then** each TLD should have exactly 40+ features
**And** no features should be NaN or undefined

### DQ-2: Coordinate Distribution
**Given** t-SNE processing completes
**When** coordinates are generated
**Then** all coordinates should be within [0, 1000] range
**And** TLDs should be distributed across the space (not clustered at origin)

### DQ-3: Category Coverage
**Given** the visualization is rendered
**Then** all unique categories in the dataset should be represented
**And** each category should have an assigned color
**And** the legend should list all categories

## Regression Test Baselines

### Baseline Screenshots
The following screenshots serve as visual regression baselines:
1. `baseline-full-view.png` - Complete visualization at default zoom
2. `baseline-zoomed-in.png` - Visualization at 3x zoom
3. `baseline-search-active.png` - Search box with "tech" entered
4. `baseline-category-filter.png` - Commercial category filter active
5. `baseline-hover-state.png` - TLD hovered with info panel
6. `baseline-selected-state.png` - TLD selected and highlighted

### Pixel Difference Threshold
**Acceptable difference**: < 0.5% of pixels may differ
**Reason**: Anti-aliasing and font rendering may vary slightly

## Improvement Criteria

### Priority 1: Critical Issues
- Application fails to load
- t-SNE processing errors
- Visualization doesn't render
- No user interaction possible

### Priority 2: Visual Issues
- Colors not distinct enough (< 8 categories visible)
- Poor clustering (similar categories not grouping)
- Labels overlapping excessively
- UI elements misaligned

### Priority 3: Performance Issues
- Load time > 5 seconds
- Interaction lag > 100ms
- Zoom/pan feels sluggish

### Priority 4: Enhancement Opportunities
- Better color scheme
- Improved label placement algorithm
- Additional interaction modes
- Better mobile responsiveness

## Success Metrics

### Visualization Quality Score
- **Color distinctiveness**: 10+ unique colors visible (pass/fail)
- **Cluster cohesion**: Within-category avg distance < between-category distance (pass/fail)
- **Label readability**: < 10% label overlap (pass/fail)

### User Experience Score
- **Load time**: < 5 seconds (pass/fail)
- **Interaction responsiveness**: < 100ms (pass/fail)
- **Visual regression**: < 0.5% pixel difference from baseline (pass/fail)

### Overall Pass Rate
**Target**: 90% of tests passing for release readiness
