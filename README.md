# Vercel Extension for Chatons

Manage your Vercel projects, deployments, domains, and environment variables directly from Chatons conversations.

## Features

- 🚀 **Deployment Management** - List, cancel, delete, and promote deployments
- 📁 **Project Management** - Create, update, and manage projects
- 🌐 **Domain Management** - Add, remove, and configure domains
- 🔐 **Environment Variables** - Manage secrets and variables
- 📊 **Monitoring** - View build logs and deployment events
- 👥 **Team Management** - Work with multiple teams

## Installation

1. Open Chatons settings
2. Go to Extensions → Add Extension
3. Search for or paste: `@thibautrey/chatons-extension-vercel`
4. Click Install

## Configuration

### Initial Setup

1. Navigate to the extension settings
2. Click "Connect Vercel Account"
3. Authorize Chatons to access your Vercel account
4. Select default team (if you have multiple)
5. Configuration is automatic after authorization

### Required Permissions

- Full project management access
- Deployment read/write access
- Domain management access
- Environment variable management

## Usage

### Project Operations

```
"List my Vercel projects"
"Get details of my project called my-app"
"Create a new Vercel project called api-server"
"Update project settings for my-app"
"Pause project my-app"
```

### Deployment Management

```
"List deployments for my-app"
"Get details of latest deployment"
"Cancel current deployment"
"Promote preview deployment to production"
```

### Domain Management

```
"List all my Vercel domains"
"Add domain example.com to my-app"
"Remove domain staging.example.com"
"Check DNS configuration for example.com"
```

### Environment Variables

```
"List environment variables for my-app"
"Create environment variable DATABASE_URL for my-app"
"Update API_KEY variable"
"Delete old TEMP_VAR variable"
```

### Build & Logs

```
"Get build events for latest deployment"
"Show deployment logs for my-app"
```

## Available Tools

**Projects**
- `vercel_list_projects` - List all projects
- `vercel_get_project` - Get project details
- `vercel_create_project` - Create new project
- `vercel_update_project` - Update project settings
- `vercel_delete_project` - Delete project
- `vercel_pause_project` - Pause project
- `vercel_unpause_project` - Unpause project

**Deployments**
- `vercel_list_deployments` - List deployments (filterable by status)
- `vercel_get_deployment` - Get deployment details
- `vercel_cancel_deployment` - Cancel deployment
- `vercel_delete_deployment` - Delete deployment
- `vercel_promote_deployment` - Promote to production
- `vercel_list_deployment_events` - Get build events
- `vercel_get_deployment_logs` - Get runtime logs

**Domains**
- `vercel_list_domains` - List all domains
- `vercel_get_domain` - Get domain details
- `vercel_add_domain` - Add domain
- `vercel_delete_domain` - Remove domain
- `vercel_get_domain_config` - Get DNS configuration
- `vercel_check_domain_availability` - Check if available
- `vercel_list_project_domains` - List domains for project
- `vercel_add_project_domain` - Add domain to project
- `vercel_delete_project_domain` - Remove domain from project
- `vercel_verify_project_domain` - Verify domain

**Environment Variables**
- `vercel_list_env_vars` - List variables for project
- `vercel_get_env_var` - Get variable value
- `vercel_create_env_vars` - Create variables
- `vercel_update_env_var` - Update variable
- `vercel_delete_env_var` - Delete variable

**DNS Records**
- `vercel_list_dns_records` - List DNS records
- `vercel_create_dns_record` - Create DNS record
- `vercel_delete_dns_record` - Delete DNS record

**Account**
- `vercel_list_teams` - List teams
- `vercel_get_team` - Get team details
- `vercel_get_user` - Get user profile

## Examples

### Deploy and Configure

```
"Create Vercel project called my-new-app"
"Add domain my-app.com to the project"
"Create environment variable API_KEY=secret"
"Promote latest deployment to production"
```

### Monitor Deployments

```
"List all deployments for my-app"
"Get logs for the latest deployment"
"Cancel deployment XYZ"
```

### Domain Setup

```
"Get DNS configuration for example.com"
"Verify domain my-app.vercel.app"
```

## Deployment States

- `BUILDING` - Build in progress
- `INITIALIZING` - Deployment initializing
- `QUEUED` - Waiting to deploy
- `READY` - Deployed successfully
- `ERROR` - Deployment failed
- `CANCELED` - Deployment was canceled

## Security

- OAuth authentication with Vercel
- Tokens stored securely
- No credentials exposed
- Direct API calls to Vercel
- Environment variables encrypted

## Requirements

- Vercel account
- Authorization via OAuth
- Network access to Vercel API

## Support

For issues or feature requests, please open an issue on [GitHub](https://github.com/thibautrey/chatons-extension-vercel).

## License

MIT

---

**Version**: 1.0.1  
**Author**: @thibautrey  
**Repository**: https://github.com/thibautrey/chatons-extension-vercel
