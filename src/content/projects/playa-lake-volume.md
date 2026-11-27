---
title: Interpolating Playa Lake Volumes Using Remote Sensing and Machine Learning in the Texas High Plains
description: Test Description
pubDate: May 30 2026
draft: false
---
![](../images/playa-lake-volume-ml-1795756509195.webp)
# Interpolating Playa Lake Volumes with Remote Sensing and Machine Learning

**Region:** Texas High Plains | **Period:** Oct 2015 – Mar 2026 | **Type:** Capstone / final project

## Summary
Playa lakes are ephemeral, closed-basin wetlands that recharge the Ogallala Aquifer and support migratory birds. Sentinel-2 only gives irregular observations (clouds, snow, ~5-day revisit), so I built a pipeline that fills the gaps and converts surface area to water volume for 66 playas.

## Problem
Cloud and snow leave gaps in the time series (up to 47 days between valid observations). About 79% of observations are dry, so the data are strongly zero-inflated and a standard regression drifts toward zero.

## Approach
1. Extracted surface water area from Sentinel-2 L2A in Google Earth Engine with AWEIsh. Dropped scenes with clear fraction < 0.80 and added a snow flag.
2. Joined daily GridMET climate (10 variables), rolling/lagged features (7/14/30-day precipitation, etc.) and static PLJV Probable Playas attributes.
3. Trained a **two-stage hurdle model** with XGBoost: a classifier for wet/dry, then a regressor for area when wet.
4. Converted area to volume using TWDB Report 386 area-elevation-volume curves, which I extracted manually. Volume is capped at 10% beyond the surveyed max area.

## Results
- 32,968 valid observations across 66 lakes.
- Classifier on 10,550 test samples: 97% accuracy, wet-class F1 0.91 (precision 0.90, recall 0.93).
- Regressor R² = 0.928, MAE ~10,102 m², RMSE ~34,444 m².
- Weaker on farmed lakes (R² 0.718 vs 0.930 unfarmed), likely irrigation runoff not captured by climate.
- Classifier relied mostly on temporal context (`dry_bounded` importance 0.735). For magnitude, lagged precipitation beat same-day precipitation.
- The 2023 event was the largest network-wide pulse (~1.5M m³ volume).

## Deliverables
Report, research poster (presented Apr 22, 2026), per-lake water-frequency rasters, daily volume time series, variable importance analysis, and maps.

## Challenges and Lessons
- My first model was an LSTM. It underperformed on zero-inflated data, so I pivoted to the hurdle model. This taught me to match model structure to data distribution.
- Snow/ice misclassified as water forced me to re-run extraction with a snow filter.
- Limitations: snow/ice errors in winter, curve bias from 2011–2017 surveys, 4 km climate grid, and a non-random sample of 66 of ~19,000 playas.

## Tech
Python, Google Earth Engine, Colab, XGBoost, GridMET (HyRiver/PyGridMET), rasters, time-series feature engineering

## Portfolio Assets to Add
- Study-area / frequency map (Fig. 1)
- Gap-filled time series for one lake (Finley 2023)
- Predicted vs observed plot
- Link to repo, poster PDF, and report
