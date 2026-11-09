// Privacy-conscious, cookieless interaction measurement.
// Pageviews and referrers are handled by Cloudflare Web Analytics at the edge.
// This only records deliberate conversion actions, with no identifiers.
(function () {
  var endpoint = "/api/e";

  function send(event, props) {
    if (!event) return;
    var payload = JSON.stringify(
      Object.assign(
        {
          event: event,
          path: window.location.pathname,
        },
        props || {}
      )
    );

    try {
      if (navigator.sendBeacon) {
        navigator.sendBeacon(endpoint, new Blob([payload], { type: "application/json" }));
        return;
      }
    } catch (_) {
      // Fall through to fetch.
    }

    fetch(endpoint, {
      method: "POST",
      body: payload,
      headers: { "Content-Type": "application/json" },
      keepalive: true,
    }).catch(function () {
      // Measurement must never interrupt the page.
    });
  }

  window.finnehTrack = send;

  document.addEventListener("click", function (event) {
    var target = event.target;
    if (!(target instanceof Element)) return;
    var element = target.closest("[data-analytics]");
    if (!element) return;
    send(element.getAttribute("data-analytics"), {
      label: element.getAttribute("data-analytics-label"),
      location: element.getAttribute("data-analytics-location"),
    });
  });
})();
