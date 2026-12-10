/**
 * XM Cloud editing hosts are provisioned with Content SDK variable names, and the
 * platform rejects deployments that set some JSS names as custom variables.
 * Map the Content SDK names onto the names JSS reads, without overriding anything
 * that is already set.
 *
 * Loaded first by the bootstrap script (package.json) and by next.config.js.
 */
const aliases = {
  JSS_EDITING_SECRET: 'SITECORE_EDITING_SECRET',
  SITECORE_EDGE_URL: 'SITECORE_EDGE_PLATFORM_HOSTNAME',
  SITECORE_EDGE_CONTEXT_ID: 'NEXT_PUBLIC_SITECORE_EDGE_CONTEXT_ID',
  SITECORE_SITE_NAME: 'NEXT_PUBLIC_DEFAULT_SITE_NAME',
};

for (const [jssName, contentSdkName] of Object.entries(aliases)) {
  if (!process.env[jssName] && process.env[contentSdkName]) {
    process.env[jssName] = process.env[contentSdkName];
  }
}
