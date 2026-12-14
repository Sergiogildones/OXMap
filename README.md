# OXMap - University of Oxford map wrapper

This repository hosts a minimal wrapper for the OXMap ArcGIS Experience Builder application. It does **not** host the GIS data.

## Files
- `index.html`: full-screen map (no added controls)
- `embed.html`: departmental map with a small 'Open full map' link
- `embed-test.html`: preview different iframe dimensions and building IDs, and generate sample embed markup
- `oxmap.js`: URL handling for selected building OBJECTIDs
- `styles.css`: minimal styling

## URLs (after GitHub Pages is enabled)
- `/OXMap/`: default map
- `/OXMap/?building=188`: full map with selected building
- `/OXMap/embed.html?building=188`: compact departmental iframe with full-map link
- `/OXMap/embed-test.html`: test harness

## Important validation before sharing
The Buildings data-source ID in `oxmap.js` is carried over from the previously tested **DOME** application. OXMap is a different Experience Builder app and may have a different ID. **Test the selection with `?building=2` and `?building=188` and update `BUILDINGS_SOURCE` from a working OXMap share URL if necessary.** Do not assume selection is working until verified.

Public embedding also requires appropriate ArcGIS item and layer sharing. No ArcGIS access tokens should ever be committed to GitHub.

## Publishing
Upload the files to the repository root. In GitHub Settings > Pages, deploy from the `main` branch `/ (root)`.

## Future maps.ox.ac.uk migration
Keep `index.html`, `embed.html`, `oxmap.js` and `styles.css` together on the University web host. The 'Open full map' link is relative to the current host/path, so it follows the new domain automatically. Existing MazeMap share URLs are **not** translated by this code; a migration/redirect mapping would need to be separately designed and tested. DNS, HTTPS, permissions and security approvals remain with the University website team.
