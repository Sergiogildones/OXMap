/* OXMap shared URL handling. No authentication tokens are stored here. */
const OXMap = (() => {
  const EXPERIENCE_URL = 'https://experience.arcgis.com/experience/31ea9f5b1427457e944be7a4109f9206';
  // Copied from the previously tested DOME selection URL.
  // IMPORTANT: This ID may differ in the new OXMap Experience Builder app.
  const BUILDINGS_SOURCE = 'dataSource_9-Buildings_for_maps_and_dashboards_5052';

  function buildingId() {
    const value = new URLSearchParams(location.search).get('building');
    return value && /^[1-9]\d*$/.test(value) ? value : null;
  }
  function experienceUrl() {
    const id = buildingId();
    if (!id) return EXPERIENCE_URL;
    const selection = 'id:' + BUILDINGS_SOURCE + ':' + id;
    return EXPERIENCE_URL + '#data_s=' + encodeURIComponent(selection) + '&zoom_to_selection=true';
  }
  function fullMapUrl() {
    const url = new URL('./', location.href);
    const id = buildingId();
    if (id) url.searchParams.set('building', id);
    return url.href;
  }
  function initFullMap(frame) { frame.src = experienceUrl(); }
  function initEmbed(frame, link) {
    frame.src = experienceUrl();
    link.href = fullMapUrl();
  }
  return { initFullMap, initEmbed };
})();
