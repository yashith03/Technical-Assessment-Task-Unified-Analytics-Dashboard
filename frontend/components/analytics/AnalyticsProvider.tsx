"use client";

import { useEffect } from "react";
import mixpanel from "mixpanel-browser";

export function AnalyticsProvider() {
  useEffect(() => {
    // Initialize Mixpanel if token is present
    const token = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN;
    if (token) {
        mixpanel.init(token, {
            debug: process.env.NODE_ENV === "development",
            track_pageview: true,
            persistence: "localStorage",
        });
        // Track the initial page load if not handled by track_pageview: true
        // mixpanel.track("Page Viewed"); 
    }
  }, []);

  return null;
}
