import { google } from 'googleapis';

const SCOPES = ['https://www.googleapis.com/auth/webmasters.readonly'];

function getRedirectUri() {
  if (process.env.GOOGLE_REDIRECT_URI) {
    return process.env.GOOGLE_REDIRECT_URI;
  }
  const baseUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : 'http://localhost:3000';
  return `${baseUrl}/api/gsc/callback`;
}

export function getOAuth2Client() {
  return new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    getRedirectUri()
  );
}

export function getAuthUrl(projectId: string): string {
  const oauth2Client = getOAuth2Client();
  return oauth2Client.generateAuthUrl({
    access_type: 'offline',
    prompt: 'consent',
    scope: SCOPES,
    state: projectId,
  });
}

export async function getTokensFromCode(code: string) {
  const oauth2Client = getOAuth2Client();
  const { tokens } = await oauth2Client.getToken(code);
  return tokens;
}

export async function refreshAccessToken(refreshToken: string) {
  const oauth2Client = getOAuth2Client();
  oauth2Client.setCredentials({ refresh_token: refreshToken });
  const { credentials } = await oauth2Client.refreshAccessToken();
  return credentials;
}

export async function fetchGscPages(
  accessToken: string,
  refreshToken: string,
  siteUrl: string,
  days: number = 28
) {
  const oauth2Client = getOAuth2Client();
  oauth2Client.setCredentials({
    access_token: accessToken,
    refresh_token: refreshToken,
  });

  const searchConsole = google.searchconsole({ version: 'v1', auth: oauth2Client });

  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(endDate.getDate() - days);

  const formatDate = (d: Date) => d.toISOString().split('T')[0];

  // Fetch pages with metrics
  const pagesResponse = await searchConsole.searchanalytics.query({
    siteUrl,
    requestBody: {
      startDate: formatDate(startDate),
      endDate: formatDate(endDate),
      dimensions: ['page'],
      rowLimit: 500,
    },
  });

  const pages = (pagesResponse.data.rows || []).map((row) => ({
    url: row.keys![0],
    clicks: row.clicks || 0,
    impressions: row.impressions || 0,
    ctr: row.ctr || 0,
    position: row.position || 0,
  }));

  // For each page, fetch its top queries
  const pagesWithQueries = await Promise.all(
    pages.slice(0, 100).map(async (page) => {
      try {
        const queryResponse = await searchConsole.searchanalytics.query({
          siteUrl,
          requestBody: {
            startDate: formatDate(startDate),
            endDate: formatDate(endDate),
            dimensions: ['query'],
            dimensionFilterGroups: [
              {
                filters: [
                  {
                    dimension: 'page',
                    operator: 'equals',
                    expression: page.url,
                  },
                ],
              },
            ],
            rowLimit: 10,
          },
        });

        return {
          ...page,
          queries: (queryResponse.data.rows || []).map((row) => ({
            query: row.keys![0],
            clicks: row.clicks || 0,
            impressions: row.impressions || 0,
            ctr: row.ctr || 0,
            position: row.position || 0,
          })),
        };
      } catch {
        return { ...page, queries: [] };
      }
    })
  );

  return pagesWithQueries;
}

export async function fetchGscSites(accessToken: string, refreshToken: string) {
  const oauth2Client = getOAuth2Client();
  oauth2Client.setCredentials({
    access_token: accessToken,
    refresh_token: refreshToken,
  });

  const searchConsole = google.searchconsole({ version: 'v1', auth: oauth2Client });
  const response = await searchConsole.sites.list();
  return (response.data.siteEntry || []).map((site) => ({
    siteUrl: site.siteUrl || '',
    permissionLevel: site.permissionLevel || '',
  }));
}
