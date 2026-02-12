//CW/backend/src/config/analytics.config.ts

import { registerAs } from '@nestjs/config';

export default registerAs('analytics', () => ({
  google: {
    propertyId: process.env.GA_PROPERTY_ID,
    clientEmail: process.env.GA_CLIENT_EMAIL,
    privateKey: process.env.GA_PRIVATE_KEY,
  },
  mixpanel: {
    projectId: process.env.MIXPANEL_PROJECT_ID,
    username: process.env.MIXPANEL_USERNAME,
    secret: process.env.MIXPANEL_SECRET,
    // Fallback for legacy API Secret
    apiSecret: process.env.MIXPANEL_API_SECRET,
  },
}));
