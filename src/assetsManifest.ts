/**
 * Toggle each entry to `true` after dropping the matching file into `public/reference/`.
 * Keeping missing files `false` ensures Remotion renders never fail on HTTP 404.
 */
export const REFERENCE_ASSETS = {
  // Brand & Hero Plates
  uvLogo: {file: 'reference/uv-logo.svg', present: false},
  heroSolarSunset: {file: 'reference/hero-solar-sunset.png', present: false},
  satelliteTupelo: {file: 'reference/satellite-tupelo.png', present: false},

  // Mobile App (6 screens from Slide 2)
  mobileDailyHub: {file: 'reference/mobile-daily-hub.png', present: false},
  mobileCalendar: {file: 'reference/mobile-compliance-calendar.png', present: false},
  mobileJsa: {file: 'reference/mobile-jsa.png', present: false},
  mobileMetrics: {file: 'reference/mobile-daily-metrics.png', present: false},
  mobileChemical: {file: 'reference/mobile-chemical-app.png', present: false},
  mobileSignedReport: {file: 'reference/mobile-signed-report.png', present: false},

  // Dashboard (6 screens from Slide 2)
  dashboardActivity: {file: 'reference/dashboard-activity.png', present: false},
  dashboardFilters: {file: 'reference/dashboard-filters.png', present: false},
  dashboardProjects: {file: 'reference/dashboard-projects.png', present: false},
  dashboardReports: {file: 'reference/dashboard-reports.png', present: false},
  dashboardInsights: {file: 'reference/dashboard-insights.png', present: false},
  dashboardNewProject: {file: 'reference/dashboard-new-project.png', present: false},

  // Client Portal (6 screens from Slide 2)
  portalOverview: {file: 'reference/portal-site-overview.png', present: false},
  portalInfoRequest: {file: 'reference/portal-info-request.png', present: false},
  portalIssueHistory: {file: 'reference/portal-issue-history.png', present: false},
  portalPhotos: {file: 'reference/portal-photo-gallery.png', present: false},
  portalReports: {file: 'reference/portal-reports.png', present: false},
  portalProjectMap: {file: 'reference/portal-project-map.png', present: false},
} as const;

export type ReferenceAssetKey = keyof typeof REFERENCE_ASSETS;
