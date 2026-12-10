const routes = {
  "/": "/index.html",
  "/about": "/pages/about.html",
  "/services": "/pages/services.html",
  "/contact": "/pages/contact.html",
  "/discuss-project": "/pages/discuss-project.html",
  "/services/wildlife-biology": "/pages/wildlife-biology.html",
  "/services/biodiversity-assessment": "/pages/biodiversity-assessment.html",
  "/services/conservation-planning": "/pages/conservation-planning.html",
  "/services/impact-mitigation": "/pages/impact-mitigation.html",
  "/services/monitoring-evaluation": "/pages/monitoring-evaluation.html",
  "/services/training-knowledge": "/pages/training-knowledge.html"
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    const destination = routes[path];

    if (destination) {
      url.pathname = destination;
      return env.ASSETS.fetch(new Request(url, request));
    }

    return env.ASSETS.fetch(request);
  }
};