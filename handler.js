// Vercel extension handler
// Handles all Vercel API tool calls with requirement sheet for API token setup.

var EXTENSION_ID = '@thibautrey/chatons-extension-vercel';
var API_TOKEN_KEY = 'vercel_api_token';
var VERCEL_BASE = 'https://api.vercel.com';

async function getToken(ctx) {
  var result = await ctx.storageKvGet(EXTENSION_ID, API_TOKEN_KEY);
  var token = (result && result.ok && typeof result.data === 'string' && result.data.trim())
    ? result.data.trim() : null;
  return token;
}

function buildRequirementSheetHtml() {
  return '<!DOCTYPE html>\n' +
    '<html>\n<head>\n<meta charset="utf-8">\n' +
    '<style>\n' +
    '  * { box-sizing: border-box; margin: 0; padding: 0; }\n' +
    '  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 24px; color: #1a1a2e; background: transparent; }\n' +
    '  .dark body { color: #e0e0e6; }\n' +
    '  h2 { font-size: 16px; margin-bottom: 8px; }\n' +
    '  p { font-size: 13px; color: #666; margin-bottom: 16px; }\n' +
    '  .dark p { color: #999; }\n' +
    '  label { display: block; font-size: 13px; font-weight: 500; margin-bottom: 6px; margin-top: 12px; }\n' +
    '  input[type="text"] { width: 100%; padding: 8px 12px; border: 1px solid #d0d0d8; border-radius: 6px; font-size: 14px; background: #fff; color: #1a1a2e; outline: none; }\n' +
    '  .dark input[type="text"] { background: #2a2a3e; border-color: #444; color: #e0e0e6; }\n' +
    '  input[type="text"]:focus { border-color: #0070f3; }\n' +
    '  .actions { display: flex; gap: 8px; margin-top: 16px; }\n' +
    '  button { padding: 8px 16px; border-radius: 6px; font-size: 13px; font-weight: 500; cursor: pointer; border: 1px solid transparent; }\n' +
    '  .btn-primary { background: #0070f3; color: #fff; }\n' +
    '  .btn-primary:hover { background: #005bb5; }\n' +
    '  .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }\n' +
    '  .btn-secondary { background: transparent; color: #666; border-color: #d0d0d8; }\n' +
    '  .dark .btn-secondary { color: #999; border-color: #444; }\n' +
    '  .btn-secondary:hover { background: #f0f0f4; }\n' +
    '  .dark .btn-secondary:hover { background: #333; }\n' +
    '  .help { font-size: 12px; color: #888; margin-top: 8px; }\n' +
    '  .help a { color: #0070f3; text-decoration: none; }\n' +
    '  .help a:hover { text-decoration: underline; }\n' +
    '  .error { color: #e5534b; font-size: 12px; margin-top: 6px; display: none; }\n' +
    '</style>\n</head>\n<body>\n' +
    '  <h2>Vercel API Token Required</h2>\n' +
    '  <p>Enter your Vercel access token to enable project and deployment management.</p>\n' +
    '  <label for="apiToken">Access Token</label>\n' +
    '  <input type="text" id="apiToken" placeholder="Enter your Vercel access token" autocomplete="off" spellcheck="false" />\n' +
    '  <div class="error" id="error">Please enter a valid token.</div>\n' +
    '  <div class="help">\n' +
    '    Create a token at\n' +
    '    <a href="https://vercel.com/account/tokens" target="_blank" rel="noopener">vercel.com/account/tokens</a>\n' +
    '  </div>\n' +
    '  <div class="actions">\n' +
    '    <button class="btn-primary" id="saveBtn" disabled>Save &amp; Continue</button>\n' +
    '    <button class="btn-secondary" id="cancelBtn">Cancel</button>\n' +
    '  </div>\n' +
    '  <script>\n' +
    '    (function() {\n' +
    '      var tokenInput = document.getElementById("apiToken");\n' +
    '      var saveBtn = document.getElementById("saveBtn");\n' +
    '      var cancelBtn = document.getElementById("cancelBtn");\n' +
    '      var errorEl = document.getElementById("error");\n' +
    '      try { if (window.parent && window.parent.document && window.parent.document.documentElement.classList.contains("dark")) { document.documentElement.classList.add("dark"); } } catch(_) {}\n' +
    '      function checkValid() { saveBtn.disabled = !tokenInput.value.trim(); errorEl.style.display = "none"; }\n' +
    '      tokenInput.addEventListener("input", checkValid);\n' +
    '      saveBtn.addEventListener("click", async function() {\n' +
    '        var token = tokenInput.value.trim();\n' +
    '        if (!token) { errorEl.textContent = "Please enter a valid token."; errorEl.style.display = "block"; return; }\n' +
    '        if (token.length > 500) { errorEl.textContent = "Token is too long (max 500 characters)."; errorEl.style.display = "block"; return; }\n' +
    '        saveBtn.disabled = true;\n' +
    '        try {\n' +
    '          var chatonBridge = window.parent.chaton || window.chaton;\n' +
    '          if (!chatonBridge) throw new Error("Chatons bridge not found.");\n' +
    '          if (typeof chatonBridge.extensionStorageKvSet !== "function") throw new Error("Storage API not available.");\n' +
    '          var result = await chatonBridge.extensionStorageKvSet("' + EXTENSION_ID + '", "' + API_TOKEN_KEY + '", token);\n' +
    '          if (!result || result.error) throw new Error("Failed to save token: " + (result && result.error || "Unknown error"));\n' +
    '          window.parent.postMessage({ type: "chaton:requirement-sheet:confirm" }, "*");\n' +
    '        } catch(e) {\n' +
    '          saveBtn.disabled = false;\n' +
    '          errorEl.textContent = e.message || "Failed to save token.";\n' +
    '          errorEl.style.display = "block";\n' +
    '        }\n' +
    '      });\n' +
    '      cancelBtn.addEventListener("click", function() {\n' +
    '        window.parent.postMessage({ type: "chaton:requirement-sheet:dismiss" }, "*");\n' +
    '      });\n' +
    '      tokenInput.focus();\n' +
    '    })();\n' +
    '  </script>\n' +
    '</body>\n</html>';
}

function missingTokenError() {
  return {
    ok: false,
    error: {
      code: 'missing_config',
      message: 'Vercel API token not configured. Please provide your access token.',
      requirementSheet: {
        html: buildRequirementSheetHtml(),
        title: 'Vercel Configuration',
      },
      pending: true,
    },
  };
}

// Build query string from optional teamId + extra params
function buildQs(params) {
  var parts = [];
  for (var key in params) {
    if (params[key] !== undefined && params[key] !== null && params[key] !== '') {
      parts.push(encodeURIComponent(key) + '=' + encodeURIComponent(params[key]));
    }
  }
  return parts.length > 0 ? '?' + parts.join('&') : '';
}

// Generic REST call to Vercel API
async function vercelApi(token, method, path, body, queryParams) {
  var url = VERCEL_BASE + path + buildQs(queryParams || {});
  var opts = {
    method: method,
    headers: {
      'Authorization': 'Bearer ' + token,
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
  };
  if (body && (method === 'POST' || method === 'PATCH' || method === 'PUT' || method === 'DELETE')) {
    opts.body = JSON.stringify(body);
  }

  var res;
  try {
    res = await fetch(url, opts);
  } catch (e) {
    throw new Error('Failed to connect to Vercel API: ' + (e.message || String(e)));
  }

  var text = await res.text();
  if (!res.ok) {
    var errorDetail = text;
    try {
      var parsed = JSON.parse(text);
      errorDetail = (parsed.error && parsed.error.message) || parsed.message || text;
    } catch(_) {}
    throw new Error('Vercel API error (' + res.status + '): ' + (errorDetail || 'Unknown error'));
  }
  if (!text || text.trim() === '') return {};
  try { return JSON.parse(text); } catch (_) { return { raw: text }; }
}

// ---- Project handlers ----

async function listProjects(payload, token) {
  var qs = { teamId: payload.teamId, limit: payload.limit || 20, search: payload.search };
  return await vercelApi(token, 'GET', '/v9/projects', null, qs);
}

async function getProject(payload, token) {
  return await vercelApi(token, 'GET', '/v9/projects/' + encodeURIComponent(payload.idOrName), null, { teamId: payload.teamId });
}

async function createProject(payload, token) {
  var body = { name: payload.name };
  if (payload.framework) body.framework = payload.framework;
  if (payload.gitRepository) body.gitRepository = payload.gitRepository;
  return await vercelApi(token, 'POST', '/v10/projects', body, { teamId: payload.teamId });
}

async function updateProject(payload, token) {
  var body = {};
  if (payload.name) body.name = payload.name;
  if (payload.framework) body.framework = payload.framework;
  if (payload.buildCommand !== undefined) body.buildCommand = payload.buildCommand;
  if (payload.outputDirectory !== undefined) body.outputDirectory = payload.outputDirectory;
  if (payload.installCommand !== undefined) body.installCommand = payload.installCommand;
  if (payload.devCommand !== undefined) body.devCommand = payload.devCommand;
  if (payload.rootDirectory !== undefined) body.rootDirectory = payload.rootDirectory;
  return await vercelApi(token, 'PATCH', '/v9/projects/' + encodeURIComponent(payload.idOrName), body, { teamId: payload.teamId });
}

async function deleteProject(payload, token) {
  return await vercelApi(token, 'DELETE', '/v9/projects/' + encodeURIComponent(payload.idOrName), null, { teamId: payload.teamId });
}

async function pauseProject(payload, token) {
  return await vercelApi(token, 'POST', '/v1/projects/' + encodeURIComponent(payload.idOrName) + '/pause', {}, { teamId: payload.teamId });
}

async function unpauseProject(payload, token) {
  return await vercelApi(token, 'POST', '/v1/projects/' + encodeURIComponent(payload.idOrName) + '/unpause', {}, { teamId: payload.teamId });
}

// ---- Deployment handlers ----

async function listDeployments(payload, token) {
  var qs = { teamId: payload.teamId, limit: payload.limit || 20 };
  if (payload.projectId) qs.projectId = payload.projectId;
  if (payload.target) qs.target = payload.target;
  if (payload.state) qs.state = payload.state;
  return await vercelApi(token, 'GET', '/v6/deployments', null, qs);
}

async function getDeployment(payload, token) {
  return await vercelApi(token, 'GET', '/v13/deployments/' + encodeURIComponent(payload.idOrUrl), null, { teamId: payload.teamId });
}

async function cancelDeployment(payload, token) {
  return await vercelApi(token, 'PATCH', '/v12/deployments/' + encodeURIComponent(payload.id) + '/cancel', null, { teamId: payload.teamId });
}

async function deleteDeployment(payload, token) {
  return await vercelApi(token, 'DELETE', '/v13/deployments/' + encodeURIComponent(payload.id), null, { teamId: payload.teamId });
}

async function listDeploymentEvents(payload, token) {
  return await vercelApi(token, 'GET', '/v3/deployments/' + encodeURIComponent(payload.id) + '/events', null, { teamId: payload.teamId });
}

async function getDeploymentLogs(payload, token) {
  return await vercelApi(token, 'GET', '/v2/deployments/' + encodeURIComponent(payload.id) + '/events', null, { teamId: payload.teamId });
}

// ---- Domain handlers ----

async function listDomains(payload, token) {
  return await vercelApi(token, 'GET', '/v5/domains', null, { teamId: payload.teamId, limit: payload.limit || 20 });
}

async function getDomain(payload, token) {
  return await vercelApi(token, 'GET', '/v5/domains/' + encodeURIComponent(payload.name), null, { teamId: payload.teamId });
}

async function addDomain(payload, token) {
  return await vercelApi(token, 'POST', '/v5/domains', { name: payload.name }, { teamId: payload.teamId });
}

async function deleteDomain(payload, token) {
  return await vercelApi(token, 'DELETE', '/v6/domains/' + encodeURIComponent(payload.name), null, { teamId: payload.teamId });
}

async function getDomainConfig(payload, token) {
  return await vercelApi(token, 'GET', '/v6/domains/' + encodeURIComponent(payload.name) + '/config', null, { teamId: payload.teamId });
}

async function checkDomainAvailability(payload, token) {
  return await vercelApi(token, 'GET', '/v4/domains/status', null, { name: payload.name, teamId: payload.teamId });
}

// ---- Project domain handlers ----

async function listProjectDomains(payload, token) {
  return await vercelApi(token, 'GET', '/v9/projects/' + encodeURIComponent(payload.idOrName) + '/domains', null, { teamId: payload.teamId });
}

async function addProjectDomain(payload, token) {
  var body = { name: payload.name };
  if (payload.redirect) body.redirect = payload.redirect;
  if (payload.redirectStatusCode) body.redirectStatusCode = payload.redirectStatusCode;
  return await vercelApi(token, 'POST', '/v10/projects/' + encodeURIComponent(payload.idOrName) + '/domains', body, { teamId: payload.teamId });
}

async function deleteProjectDomain(payload, token) {
  return await vercelApi(token, 'DELETE', '/v9/projects/' + encodeURIComponent(payload.idOrName) + '/domains/' + encodeURIComponent(payload.domain), null, { teamId: payload.teamId });
}

async function verifyProjectDomain(payload, token) {
  return await vercelApi(token, 'POST', '/v9/projects/' + encodeURIComponent(payload.idOrName) + '/domains/' + encodeURIComponent(payload.domain) + '/verify', {}, { teamId: payload.teamId });
}

// ---- Environment variable handlers ----

async function listEnvVars(payload, token) {
  return await vercelApi(token, 'GET', '/v9/projects/' + encodeURIComponent(payload.idOrName) + '/env', null, { teamId: payload.teamId });
}

async function getEnvVar(payload, token) {
  return await vercelApi(token, 'GET', '/v1/projects/' + encodeURIComponent(payload.idOrName) + '/env/' + encodeURIComponent(payload.envId), null, { teamId: payload.teamId });
}

async function createEnvVars(payload, token) {
  return await vercelApi(token, 'POST', '/v10/projects/' + encodeURIComponent(payload.idOrName) + '/env', payload.envVars, { teamId: payload.teamId });
}

async function updateEnvVar(payload, token) {
  var body = {};
  if (payload.key) body.key = payload.key;
  if (payload.value !== undefined) body.value = payload.value;
  if (payload.type) body.type = payload.type;
  if (payload.target) body.target = payload.target;
  return await vercelApi(token, 'PATCH', '/v9/projects/' + encodeURIComponent(payload.idOrName) + '/env/' + encodeURIComponent(payload.envId), body, { teamId: payload.teamId });
}

async function deleteEnvVar(payload, token) {
  return await vercelApi(token, 'DELETE', '/v9/projects/' + encodeURIComponent(payload.idOrName) + '/env/' + encodeURIComponent(payload.envId), null, { teamId: payload.teamId });
}

// ---- Team handlers ----

async function listTeams(payload, token) {
  return await vercelApi(token, 'GET', '/v2/teams', null, { limit: payload.limit || 20 });
}

async function getTeam(payload, token) {
  return await vercelApi(token, 'GET', '/v2/teams/' + encodeURIComponent(payload.teamId));
}

// ---- User handler ----

async function getUser(payload, token) {
  return await vercelApi(token, 'GET', '/v2/user');
}

// ---- DNS handlers ----

async function listDnsRecords(payload, token) {
  return await vercelApi(token, 'GET', '/v4/domains/' + encodeURIComponent(payload.domain) + '/records', null, { teamId: payload.teamId });
}

async function createDnsRecord(payload, token) {
  var body = {
    name: payload.name,
    type: payload.type,
    value: payload.value,
  };
  if (payload.ttl) body.ttl = payload.ttl;
  if (payload.mxPriority !== undefined) body.mxPriority = payload.mxPriority;
  return await vercelApi(token, 'POST', '/v2/domains/' + encodeURIComponent(payload.domain) + '/records', body, { teamId: payload.teamId });
}

async function deleteDnsRecord(payload, token) {
  return await vercelApi(token, 'DELETE', '/v2/domains/' + encodeURIComponent(payload.domain) + '/records/' + encodeURIComponent(payload.recordId), null, { teamId: payload.teamId });
}

// ---- Promote handler ----

async function promoteDeployment(payload, token) {
  return await vercelApi(token, 'POST', '/v10/projects/' + encodeURIComponent(payload.idOrName) + '/promote/' + encodeURIComponent(payload.deploymentId), {}, { teamId: payload.teamId });
}

// ---- Routing table ----

var ROUTES = {
  vercel_list_projects: listProjects,
  vercel_get_project: getProject,
  vercel_create_project: createProject,
  vercel_update_project: updateProject,
  vercel_delete_project: deleteProject,
  vercel_pause_project: pauseProject,
  vercel_unpause_project: unpauseProject,
  vercel_list_deployments: listDeployments,
  vercel_get_deployment: getDeployment,
  vercel_cancel_deployment: cancelDeployment,
  vercel_delete_deployment: deleteDeployment,
  vercel_list_deployment_events: listDeploymentEvents,
  vercel_get_deployment_logs: getDeploymentLogs,
  vercel_list_domains: listDomains,
  vercel_get_domain: getDomain,
  vercel_add_domain: addDomain,
  vercel_delete_domain: deleteDomain,
  vercel_get_domain_config: getDomainConfig,
  vercel_check_domain_availability: checkDomainAvailability,
  vercel_list_project_domains: listProjectDomains,
  vercel_add_project_domain: addProjectDomain,
  vercel_delete_project_domain: deleteProjectDomain,
  vercel_verify_project_domain: verifyProjectDomain,
  vercel_list_env_vars: listEnvVars,
  vercel_get_env_var: getEnvVar,
  vercel_create_env_vars: createEnvVars,
  vercel_update_env_var: updateEnvVar,
  vercel_delete_env_var: deleteEnvVar,
  vercel_list_teams: listTeams,
  vercel_get_team: getTeam,
  vercel_get_user: getUser,
  vercel_list_dns_records: listDnsRecords,
  vercel_create_dns_record: createDnsRecord,
  vercel_delete_dns_record: deleteDnsRecord,
  vercel_promote_deployment: promoteDeployment,
};

function normalizeApiName(apiName) {
  var raw = typeof apiName === 'string' ? apiName.trim() : '';
  if (!raw) return '';
  // Accept dotted names (vercel.list_projects) or underscored (vercel_list_projects)
  if (raw.indexOf('vercel.') === 0) {
    return 'vercel_' + raw.slice('vercel.'.length);
  }
  return raw;
}

export default async function handler(apiName, payload, ctx) {
  var p = (payload && typeof payload === 'object' && !Array.isArray(payload)) ? payload : {};
  var normalizedApiName = normalizeApiName(apiName);

  var fn = ROUTES[normalizedApiName];
  if (!fn) {
    var err = { code: 'not_found', message: 'API ' + apiName + ' not found on ' + EXTENSION_ID };
    console.error('[Vercel Extension] ' + err.message);
    return { ok: false, error: err };
  }

  var token = await getToken(ctx);
  if (!token) {
    console.warn('[Vercel Extension] Missing API token. Showing requirement sheet.');
    return missingTokenError();
  }

  try {
    console.log('[Vercel Extension] Calling API:', normalizedApiName);
    var data = await fn(p, token);
    console.log('[Vercel Extension] API success:', normalizedApiName);
    return { ok: true, data: data };
  } catch (e) {
    var errorMessage = e.message || String(e) || 'Unknown error';
    console.error('[Vercel Extension] API error:', normalizedApiName, errorMessage, e);
    return { ok: false, error: { code: 'api_error', message: errorMessage } };
  }
}
