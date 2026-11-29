---
title: Flood Modeling in Central and North East Thailand
description: Random forest model predicting regional flood extent from climate, terrain, and land-cover rasters
tags:
  - random-forest
  - flood-modeling
  - remote-sensing
  - google-earth-engine
  - r
pubDate: 2025-04-29
draft: false
---
![](../images/flood-modeling-thailand-1795942037231.webp)
# Flood Modeling in Central and North East Thailand

**Course:** GEOG 4023 final presentation (Apr 29, 2025) | **Method:** Random forest (R `ranger`)

## Summary
Built a random forest model to predict regional flood occurrence across study areas in Central and North East Thailand, using historical flood observations and environmental predictors.

Study Area:

![|189x326](../images/flood-modeling-thailand-1795940740257.webp)

## Data
| Layer | Source | Notes |
|---|---|---|
| Flood extent (response) | Cloud to Street / Dartmouth Flood Observatory via Google Earth Engine | 30 m, daily 2000-2018 |
| Precipitation | WorldClim | 2.5 arc-min, 2013 monthly |
| Elevation (DEM) | WorldClim | 0.5 arc-min |
| Land use | savGIS | 30 m, 2000 |
| Rivers and distance to rivers | savGIS | Distance derived from river layer |
| Lithology | University of Hamburg | 2000 |
| Slope and aspect | Derived from DEM | |

![](../images/flood-modeling-thailand-1795941163471.webp)

## Method
- Chose the `ranger` library because it is faster, though more limiting than other options.
- Trained and compared models across several study areas. Study Area 2 gave the best result.
- Final settings: 200 trees, mtry = 2.
- Evaluated predictor influence with permutation importance.

## Results
Permutation importance ranking: precipitation (0.0079), elevation (0.0076), distance to rivers (0.0042), lithology (0.0028), slope (0.0014), forest type (0.0010), aspect (0.0004). Precipitation and elevation lead, which fits flood physics: wet, low-lying areas flood more. The slides show prediction maps but I couldn't read accuracy metrics from the text, so add them (AUC, accuracy, etc.) before publishing.

![](../images/flood-modeling-thailand-1795941252283.webp)

![](../images/flood-modeling-thailand-1795941273485.webp)

![](../images/flood-modeling-thailand-1795941293606.webp)

## Limitations and Next Steps
- Predictors come from different years (2000, 2013) and resolutions (30 m to 2.5 arc-min), so they were resampled to a common grid. Say how you did this.
- Only the best study area is highlighted, so generalization across areas is untested.
- Next: spatial cross-validation, dynamic rainfall inputs, and more flood-specific predictors such as HAND or flow accumulation.

## Tech
R, ranger, Google Earth Engine, WorldClim, raster resampling and terrain derivatives

