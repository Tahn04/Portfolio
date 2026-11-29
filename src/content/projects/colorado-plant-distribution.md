---
title: Colorado Native Plant Distribution Modeling (MaxEnt)
description: Test Description
pubDate: May 30 2025
draft:
---
![](../images/colorado-plant-distribution-1795758085961.webp)
# Colorado Native Plant Distribution Modeling (MaxEnt)

**Species:** Whipple's Penstemon (*Penstemon whippleanus*) | **Region:** Rocky Mountains, Colorado | **Type:** Course presentation

## Summary
A species distribution model that predicts where Whipple's Penstemon occurs now and how its suitable habitat may shift under future climate scenarios.

## Why MaxEnt
The data are presence-only iNaturalist observations. MaxEnt handles presence-only data and is widely used. Goals were to understand spatial distribution, identify influential climate factors, and project into future climates.

## Method
- Occurrence points from iNaturalist, with random background sampling.
- WorldClim monthly max/min temperature and precipitation, aggregated to annual and used to compute BIO1–BIO19 for 2020 and 2021.
- 80/20 train/test split.

## Results

| Model | Presences | Absences | AUC   | Correlation |
| ----- | --------- | -------- | ----- | ----------- |
| 2020  | 58        | 100      | 0.966 | 0.839       |
| 2021  | 91        | 100      | 0.953 | 0.758       |

- Top contributors: BIO19 (precip. of coldest quarter), BIO17 (precip. of driest quarter), BIO5 (max temp of warmest month).
- Projected habitat for 15, 16–35, and 36–55 years out under SSP126, SSP245 and SSP585.

![](../images/colorado-plant-distribution-1795940249862.webp)

## What I Learned / Next Steps
- Handling presence-only data, bioclimatic variables, and scenario-based projection.
- To strengthen: spatial cross-validation, correct for observer bias in iNaturalist, and test collinearity among BIO variables.

## Tech
R (dismo-style ModelEvaluation output), MaxEnt, WorldClim, iNaturalist, CMIP6 SSPs