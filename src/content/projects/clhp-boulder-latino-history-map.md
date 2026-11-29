---
title: "Chicano and Latino History Project: Boulder County Interactive Map"
description: Test Description
pubDate: Dec 20 2025
draft:
---
![](../images/clhp-boulder-latino-history-map-1795758261432.webp)
# Chicano and Latino History Project: Boulder County Interactive Map

**Team:** Benjamin Booker, Tahn Jandai, Kathryn Saunders | **Tool:** Mapbox
## Summary
Recreated an interactive map of addresses tied to Latino heritage in Boulder County (Boulder, Longmont, Lafayette) using census data from 1916–1975. The map distinguishes people of Latino heritage, CU affiliates, and CU students. See the live map at https://latinohistoryproject.org/boulder/clhp-map

## Workflow
1. **Explore:** Reviewed the source data and its GeoJSON structure (address, residents, roles, CU affiliation).
2. **Process:** Combined several Excel sheets, converted to GeoJSON, edited the structure, and geocoded with geopy. Result: 2,256 households.
3. **Design:** Iterated on the Mapbox map design.
4. **Publish:** Live at the Latino History Project site.
5. **Extend:** Added digitized historical basemaps (USGS and CU Map Library) as reference.

## Challenges and Next Steps
- Embedding on the host site was blocked by Wordfence. Fallback of adding points to the Omeka GeoLocation map would lose granularity and interactivity.
- Next: link map to a project email, add more historical basemaps.

## Tech
Mapbox GL JS, GeoJSON, Python, geopy, historical map layers

## Portfolio Assets to Add
Screenshot/GIF of the map, link to the live map, a sample GeoJSON feature (anonymized if needed), and your specific contribution.
