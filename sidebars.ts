import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';
import recipesData from './src/data/recipes.json';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// Icons for cookbook collections. Collections that share a name with a
// Guides section reuse its icon so the two sections read as a pair. Product
// functions use the Glean app's glyph (see scripts/icon-usage.test.ts).
const COLLECTION_ICONS: Record<string, { icon: string; iconSet: string }> = {
  chat: { icon: 'message-with-sparkles', iconSet: 'glean' },
  search: { icon: 'search', iconSet: 'glean' },
  documents: { icon: 'file-text', iconSet: 'glean' },
  agents: { icon: 'agent', iconSet: 'glean' },
  skills: { icon: 'skill', iconSet: 'glean' },
  triggers: { icon: 'zap', iconSet: 'glean' },
  'complete-apps': { icon: 'Layers', iconSet: 'feather' },
};

// Generated from the compiled recipe registry so the list can never drift
// from the real set of recipe pages. One category per cookbook collection,
// with recipes in the collection's path order. Recipe .mdx files carry no
// frontmatter (metadata lives in the registry), so the sidebar label is set
// explicitly here rather than relying on Docusaurus's `sidebar_label`.
const cookbookCollections = recipesData.collections.flatMap((collection) => {
  const items = collection.recipes
    .map((id) => recipesData.recipes.find((r) => r.id === id))
    .filter(
      (recipe): recipe is (typeof recipesData.recipes)[number] =>
        recipe !== undefined && recipe.visibility !== 'preview',
    )
    .map((recipe) => ({
      type: 'doc' as const,
      id: `cookbook/${recipe.id}`,
      label: recipe.sidebarLabel ?? recipe.title,
    }));
  return items.length === 0
    ? []
    : [
        {
          type: 'category' as const,
          label: collection.label,
          collapsible: true,
          collapsed: true,
          customProps: COLLECTION_ICONS[collection.id],
          items,
        },
      ];
});

const baseSidebars: SidebarsConfig = {
  docSidebar: [
    {
      type: 'category',
      label: 'Get Started',
      collapsible: false,
      collapsed: false,
      items: [
        {
          type: 'doc',
          id: 'get-started/home',
          label: 'Home',
          customProps: {
            icon: 'Home',
            iconSet: 'feather',
          },
        },
        {
          type: 'doc',
          id: 'get-started/key-terms',
          label: 'Key Terms',
          customProps: {
            icon: 'FileText',
            iconSet: 'feather',
          },
        },
        {
          type: 'doc',
          id: 'videos',
          label: 'Videos',
          customProps: {
            icon: 'PlayCircle',
            iconSet: 'feather',
          },
        },
        {
          type: 'doc',
          id: 'changelog/index',
          label: 'Changelog',
          customProps: {
            icon: 'Rss',
            iconSet: 'feather',
          },
        },
      ],
    },
    {
      type: 'category',
      label: 'Guides',
      collapsible: false,
      collapsed: false,
      items: [
        {
          type: 'category',
          label: 'Search',
          customProps: {
            icon: 'search',
            iconSet: 'glean',
          },
          items: [
            {
              type: 'doc',
              id: 'guides/search/filtering-results',
              label: 'Filtering Results',
            },
            {
              type: 'doc',
              id: 'guides/search/datasource-filters',
              label: 'Datasource Filters',
            },
            {
              type: 'doc',
              id: 'guides/search/faceted-filters',
              label: 'Faceted Filtering',
            },
            {
              type: 'doc',
              id: 'guides/search/llm-content',
              label: 'LLM Snippets',
            },
          ],
        },
        {
          type: 'category',
          label: 'Agents',
          customProps: {
            icon: 'agent',
            iconSet: 'glean',
          },
          items: [
            {
              type: 'doc',
              id: 'guides/agents/overview',
              label: 'Overview',
            },
            {
              type: 'doc',
              id: 'guides/agents/direct-api',
              label: 'Direct API Integration',
            },
            {
              type: 'doc',
              id: 'guides/agents/langchain',
              label: 'LangChain Integration',
            },
            {
              type: 'doc',
              id: 'guides/agents/toolkit',
              label: 'Agent Toolkit',
            },
            {
              type: 'doc',
              id: 'guides/agents/nvidia-example',
              label: 'NVIDIA NIM Example',
            },
            {
              type: 'doc',
              id: 'guides/agents/specification',
              label: 'Agent Specification',
            },
          ],
        },
        {
          type: 'category',
          label: 'Tools',
          customProps: {
            icon: 'tools',
            iconSet: 'glean',
          },
          items: [
            {
              type: 'doc',
              id: 'guides/tools/authentication',
              label: 'Authentication',
            },
            {
              type: 'doc',
              id: 'guides/tools/create-tools',
              label: 'Creating Tools',
            },
            {
              type: 'category',
              label: 'Examples',
              items: [
                {
                  type: 'doc',
                  id: 'guides/tools/examples/google-calendar-events',
                  label: 'Google Calendar Events',
                },
              ],
            },
            {
              type: 'doc',
              id: 'guides/tools/faq',
              label: 'FAQ',
            },
          ],
        },
        {
          type: 'category',
          label: 'Triggers',
          customProps: {
            icon: 'zap',
            iconSet: 'glean',
          },
          items: [
            {
              type: 'doc',
              id: 'guides/triggers/overview',
              label: 'Overview',
            },
            {
              type: 'doc',
              id: 'guides/triggers/webhook-delivery',
              label: 'Webhook Delivery',
            },
          ],
        },
        {
          type: 'category',
          label: 'MCP',
          customProps: {
            icon: 'mcp',
            iconSet: 'glean',
          },
          items: [
            {
              type: 'doc',
              id: 'guides/mcp/mcp',
              label: 'Remote MCP Server',
            },
            {
              type: 'doc',
              id: 'guides/mcp/supported-hosts',
              label: 'Supported Hosts',
            },
            {
              type: 'doc',
              id: 'guides/mcp/troubleshooting',
              label: 'Troubleshooting',
            },
            {
              type: 'doc',
              id: 'docs-mcp',
              label: 'Docs MCP Server',
            },
            {
              type: 'doc',
              id: 'guides/mcp/claude-code',
              label: 'Claude Code Plugin',
            },
            {
              type: 'doc',
              id: 'guides/mcp/cursor',
              label: 'Cursor Plugin',
            },
            {
              type: 'doc',
              id: 'guides/mcp/codex',
              label: 'Codex Plugin',
            },
          ],
        },
        {
          type: 'category',
          label: 'Migration Guides',
          customProps: {
            icon: 'RefreshCw',
            iconSet: 'feather',
          },
          items: [
            {
              type: 'doc',
              id: 'guides/chat/deep-linked-citations',
              label: 'Deep Linked Citations',
            },
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Cookbook',
      collapsible: false,
      collapsed: false,
      items: [
        {
          type: 'doc',
          id: 'cookbook/index',
          label: 'All recipes',
          customProps: {
            icon: 'BookOpen',
            iconSet: 'feather',
          },
        },
        ...cookbookCollections,
      ],
    },
    {
      type: 'category',
      label: 'Libraries',
      collapsible: false,
      collapsed: false,
      items: [
        {
          type: 'category',
          label: 'Web SDK',
          items: [
            {
              type: 'doc',
              id: 'libraries/web-sdk/overview',
              label: 'Overview',
            },
            {
              type: 'doc',
              id: 'libraries/web-sdk/3rd-party-cookies',
              label: 'Third-Party Cookie Management',
            },
            {
              type: 'category',
              label: 'Authentication',
              items: [
                {
                  type: 'doc',
                  id: 'libraries/web-sdk/authentication/overview',
                  label: 'Overview',
                },
                {
                  type: 'doc',
                  id: 'libraries/web-sdk/authentication/default-sso',
                  label: 'Default SSO',
                },
                {
                  type: 'doc',
                  id: 'libraries/web-sdk/authentication/server-to-server',
                  label: 'Server-to-Server',
                },
              ],
            },
            {
              type: 'category',
              label: 'Components',
              items: [
                {
                  type: 'doc',
                  id: 'libraries/web-sdk/components/chat',
                  label: 'Glean Chat',
                },
                {
                  type: 'doc',
                  id: 'libraries/web-sdk/components/autocomplete',
                  label: 'Search Box + Results',
                },
                {
                  type: 'doc',
                  id: 'libraries/web-sdk/components/modal-search',
                  label: 'Modal Search',
                },
                {
                  type: 'doc',
                  id: 'libraries/web-sdk/components/sidebar',
                  label: 'Sidebar Search',
                },
                {
                  type: 'doc',
                  id: 'libraries/web-sdk/components/recommendations',
                  label: 'Recommendations',
                },
                {
                  type: 'doc',
                  id: 'libraries/web-sdk/components/settings',
                  label: 'Settings',
                },
              ],
            },
            {
              type: 'category',
              label: 'Guides',
              items: [
                {
                  type: 'doc',
                  id: 'libraries/web-sdk/guides/react',
                  label: 'React',
                },
                {
                  type: 'doc',
                  id: 'libraries/web-sdk/guides/sharepoint',
                  label: 'SharePoint',
                },
                {
                  type: 'doc',
                  id: 'libraries/web-sdk/guides/zendesk',
                  label: 'Zendesk',
                },
                {
                  type: 'doc',
                  id: 'libraries/web-sdk/guides/lumapps',
                  label: 'LumApps',
                },
                {
                  type: 'doc',
                  id: 'libraries/web-sdk/guides/brightspot',
                  label: 'Brightspot',
                },
              ],
            },
            {
              type: 'category',
              label: 'SDK Reference',
              items: [
                {
                  type: 'autogenerated',
                  dirName: 'libraries/web-sdk/reference',
                },
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'Indexing SDK',

          items: [
            {
              type: 'doc',
              id: 'libraries/indexing-sdk/index',
              label: 'Overview',
            },
            {
              type: 'doc',
              id: 'libraries/indexing-sdk/quickstart',
              label: 'Quickstart',
            },
            {
              type: 'doc',
              id: 'libraries/indexing-sdk/cli',
              label: 'CLI',
            },
            {
              type: 'category',
              label: 'Concepts',
              items: [
                {
                  type: 'doc',
                  id: 'libraries/indexing-sdk/concepts/architecture',
                  label: 'Architecture',
                },
                {
                  type: 'doc',
                  id: 'libraries/indexing-sdk/concepts/connector-types',
                  label: 'Connector Types',
                },
                {
                  type: 'doc',
                  id: 'libraries/indexing-sdk/concepts/indexing-modes',
                  label: 'Indexing Modes',
                },
              ],
            },
            {
              type: 'category',
              label: 'Pull Integrations',
              items: [
                {
                  type: 'doc',
                  id: 'libraries/indexing-sdk/pull/data-clients',
                  label: 'Data Clients',
                },
                {
                  type: 'doc',
                  id: 'libraries/indexing-sdk/pull/http-client',
                  label: 'HTTP Client',
                },
                {
                  type: 'doc',
                  id: 'libraries/indexing-sdk/pull/pagination',
                  label: 'Pagination',
                },
                {
                  type: 'doc',
                  id: 'libraries/indexing-sdk/pull/rate-limiting',
                  label: 'Rate Limiting',
                },
              ],
            },
            {
              type: 'category',
              label: 'Push & Indexing',
              items: [
                {
                  type: 'doc',
                  id: 'libraries/indexing-sdk/push/uploader',
                  label: 'PushUploader',
                },
                {
                  type: 'doc',
                  id: 'libraries/indexing-sdk/push/batching',
                  label: 'Batching & Throughput',
                },
                {
                  type: 'doc',
                  id: 'libraries/indexing-sdk/push/error-handling',
                  label: 'Error Handling',
                },
              ],
            },
            {
              type: 'doc',
              id: 'libraries/indexing-sdk/permissions',
              label: 'Permissions',
            },
            {
              type: 'category',
              label: 'Testing',
              items: [
                {
                  type: 'doc',
                  id: 'libraries/indexing-sdk/testing/overview',
                  label: 'Overview',
                },
                {
                  type: 'doc',
                  id: 'libraries/indexing-sdk/testing/unit',
                  label: 'Unit Testing',
                },
                {
                  type: 'doc',
                  id: 'libraries/indexing-sdk/testing/integration',
                  label: 'Integration Testing',
                },
                {
                  type: 'doc',
                  id: 'libraries/indexing-sdk/testing/end-to-end',
                  label: 'End-to-End Testing',
                },
              ],
            },
            {
              type: 'doc',
              id: 'libraries/indexing-sdk/observability',
              label: 'Observability',
            },
            {
              type: 'doc',
              id: 'libraries/indexing-sdk/status-and-debugging',
              label: 'Status & Debugging',
            },
            {
              type: 'category',
              label: 'Deployment',
              items: [
                {
                  type: 'doc',
                  id: 'libraries/indexing-sdk/deployment/overview',
                  label: 'Overview',
                },
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'API Clients',
          items: [
            {
              type: 'doc',
              id: 'libraries/api-clients',
              label: 'Overview',
            },
            {
              type: 'doc',
              id: 'libraries/api-clients/versioning',
              label: 'Versioning policy',
            },
            {
              type: 'doc',
              id: 'libraries/api-clients/python',
              label: 'Python',
            },
            {
              type: 'doc',
              id: 'libraries/api-clients/typescript',
              label: 'TypeScript',
            },
            {
              type: 'doc',
              id: 'libraries/api-clients/go',
              label: 'Go',
            },
            {
              type: 'doc',
              id: 'libraries/api-clients/java',
              label: 'Java',
            },
          ],
        },
      ],
    },
    {
      type: 'category' as const,
      label: 'API Overview',
      collapsible: false,
      collapsed: false,
      items: [
        {
          type: 'doc',
          id: 'api-info/overview',
          label: 'Overview',
        },
        {
          type: 'doc',
          id: 'get-started/authentication',
          label: 'Authentication',
        },
        {
          type: 'doc',
          id: 'get-started/rate-limits',
          label: 'Rate Limits and Retries',
        },
        {
          type: 'doc',
          id: 'deprecations/overview',
          label: 'Deprecations',
        },
        {
          type: 'doc',
          id: 'deprecations/index',
          label: 'Deprecation List',
        },
      ],
    },
    {
      type: 'category',
      label: 'Platform API',
      collapsible: false,
      collapsed: false,
      link: {
        type: 'doc',
        id: 'api/platform-api/platform-overview',
      },
      items: [
        {
          type: 'doc',
          id: 'api-info/platform/getting-started/overview',
          label: 'Quickstart',
        },
        {
          type: 'doc',
          id: 'api-info/platform/authentication/overview',
          label: 'Authentication',
        },
        {
          type: 'category',
          label: 'Errors',
          link: {
            type: 'doc',
            id: 'errors/index',
          },
          items: [
            {
              type: 'doc',
              id: 'errors/authentication-required',
              label: 'Authentication required',
            },
            {
              type: 'doc',
              id: 'errors/conflict',
              label: 'Conflict',
            },
            {
              type: 'doc',
              id: 'errors/expired-cursor',
              label: 'Expired cursor',
            },
            {
              type: 'doc',
              id: 'errors/gone',
              label: 'Gone',
            },
            {
              type: 'doc',
              id: 'errors/insufficient-permissions',
              label: 'Insufficient permissions',
            },
            {
              type: 'doc',
              id: 'errors/internal-error',
              label: 'Internal error',
            },
            {
              type: 'doc',
              id: 'errors/invalid-cursor',
              label: 'Invalid cursor',
            },
            {
              type: 'doc',
              id: 'errors/invalid-datasource',
              label: 'Invalid datasource',
            },
            {
              type: 'doc',
              id: 'errors/invalid-filter',
              label: 'Invalid filter',
            },
            {
              type: 'doc',
              id: 'errors/invalid-parameter',
              label: 'Invalid parameter',
            },
            {
              type: 'doc',
              id: 'errors/invalid-request',
              label: 'Invalid request',
            },
            {
              type: 'doc',
              id: 'errors/method-not-allowed',
              label: 'Method not allowed',
            },
            {
              type: 'doc',
              id: 'errors/missing-required-field',
              label: 'Missing required field',
            },
            {
              type: 'doc',
              id: 'errors/rate-limit-exceeded',
              label: 'Rate limit exceeded',
            },
            {
              type: 'doc',
              id: 'errors/request-timeout',
              label: 'Request timeout',
            },
            {
              type: 'doc',
              id: 'errors/request-too-large',
              label: 'Request too large',
            },
            {
              type: 'doc',
              id: 'errors/resource-not-found',
              label: 'Resource not found',
            },
            {
              type: 'doc',
              id: 'errors/service-unavailable',
              label: 'Service unavailable',
            },
            {
              type: 'doc',
              id: 'errors/spend-limit-exceeded',
              label: 'Spend limit exceeded',
            },
            {
              type: 'doc',
              id: 'errors/token-expired',
              label: 'Token expired',
            },
            {
              type: 'doc',
              id: 'errors/token-limit-exceeded',
              label: 'Token limit exceeded',
            },
            {
              type: 'doc',
              id: 'errors/tools-unauthorized',
              label: 'Tools unauthorized',
            },
            {
              type: 'doc',
              id: 'errors/unprocessable-query',
              label: 'Unprocessable query',
            },
          ],
        },
        {
          type: 'category',
          label: 'Platform API Reference',
          collapsible: false,
          collapsed: false,
          items: [
            {
              type: 'html',
              value: 'Agents &amp; AI',
              className: 'sidebar-api-group',
              customProps: {
                tagGroup: 'Agents & AI',
              },
            },
            {
              type: 'category',
              label: 'Agents',
              description:
                'Discover available agents, inspect their schemas, and create agent runs.',
              customProps: {
                icon: 'agent',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/platform-api/agents-overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-agents-search',
                  label: 'Search agents',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-agents-get',
                  label: 'Get agent',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-agents-get-schemas',
                  label: 'Get agent schemas',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-agents-create-run',
                  label: 'Create agent run',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-agents-cancel-run',
                  label: 'Cancel an agent run',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-agents-get-run',
                  label: 'Get agent run',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-agents-create-run-responses',
                  label: 'Respond to agent run approvals',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-agents-create',
                  label: 'Create agent',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-agents-create-run-stream',
                  label: 'Create a streaming agent run',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-agents-delete',
                  label: 'Delete agent',
                  className: 'api-method delete',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-agents-update',
                  label: 'Update agent',
                  className: 'api-method patch',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-agents-create-version',
                  label: 'Create agent version',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-agents-delete-version',
                  label: 'Delete agent version',
                  className: 'api-method delete',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-agents-get-version',
                  label: 'Get agent version',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-agents-list-runs',
                  label: 'List agent runs',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-agents-list-versions',
                  label: 'List agent versions',
                  className: 'api-method get',
                },
              ],
            },
            {
              type: 'category',
              label: 'Chat',
              description:
                'Create chat responses grounded in your Glean instance.',
              customProps: {
                icon: 'message-with-sparkles',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/platform-api/chat-overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-chat-create',
                  label: 'Create a chat response',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-chat-create-stream',
                  label:
                    'SDK-only logical operation. HTTP clients must call the base path; the URL fragment is not sent. Create a chat response',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-chat-update',
                  label: 'Update a chat',
                  className: 'api-method patch',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-chat-cancel',
                  label: 'Cancel a chat',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-chat-resume',
                  label: 'Resume a chat stream',
                  className: 'api-method get',
                },
              ],
            },
            {
              type: 'category',
              label: 'Models',

              description:
                'List the models configured for you, and which Platform endpoints accept each one.',

              customProps: {
                icon: 'auto-model',
                iconSet: 'glean',
              },

              link: {
                type: 'doc',
                id: 'api/platform-api/models-overview',
              },

              items: [
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-models-list',
                  label: 'List models',
                  className: 'api-method get',
                },
              ],
            },
            {
              type: 'category',
              label: 'Skills',
              description:
                'Discover, validate, import, synchronize, and manage skills through the Platform API.',
              customProps: {
                icon: 'skill',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/platform-api/skills-overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-skills-list',
                  label: 'List skills',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-skills-create',
                  label: 'Create skill',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-skills-validate',
                  label: 'Validate skill bundle',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-skills-get',
                  label: 'Retrieve skill',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-skills-get-content',
                  label: 'Download skill content',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-skills-list-versions',
                  label: 'List skill versions',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-skills-create-version',
                  label: 'Create skill version',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-skills-get-version',
                  label: 'Retrieve skill version',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-skills-get-version-content',
                  label: 'Download skill version content',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-skills-delete',
                  label: 'Delete skill',
                  className: 'api-method delete',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-skills-import',
                  label: 'Import skills from GitHub',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-skills-preview-source',
                  label: 'Preview a GitHub skill source',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-skills-sync',
                  label: 'Sync a GitHub-imported skill',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-skills-update',
                  label: 'Update skill',
                  className: 'api-method patch',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-skills-preview-source-stream',
                  label: 'Preview a GitHub skill source as events',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'html',
              value: 'Search &amp; Data',
              className: 'sidebar-api-group',
              customProps: {
                tagGroup: 'Search & Data',
              },
            },
            {
              type: 'category',
              label: 'Documents',
              description:
                'Retrieve permission-visible indexed documents by URL or Glean ID.',
              customProps: {
                icon: 'file-text',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/platform-api/documents-overview',
              },

              items: [
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-documents-batch',
                  label: 'Batch get documents',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-documents-get-by-url',
                  label: 'Get document by URL',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-documents-get',
                  label: 'Get document by ID',
                  className: 'api-method get',
                },
              ],
            },
            {
              type: 'category',
              label: 'Search',
              description:
                'Build permission-aware search experiences with relevant results, filters, and time ranges.',
              customProps: {
                icon: 'search',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/platform-api/search-overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-search',
                  label: 'Search',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-search-filters',
                  label: 'List search filters',
                  className: 'api-method get',
                },
              ],
            },
            {
              type: 'html',
              value: 'Automation',
              className: 'sidebar-api-group',
              customProps: {
                tagGroup: 'Automation',
              },
            },
            {
              type: 'category',
              label: 'Triggers',
              description:
                'Subscribe to Glean content events and receive signed webhooks using curated trigger presets.',
              customProps: {
                icon: 'zap',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/platform-api/triggers-overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-trigger-presets-list',
                  label: 'List trigger presets',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-trigger-presets-get',
                  label: 'Get trigger preset',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-trigger-presets-input-values-list',
                  label: 'Search trigger preset input values',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-triggers-create',
                  label: 'Create trigger',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-triggers-list',
                  label: 'List triggers',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-triggers-get',
                  label: 'Get trigger',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-triggers-update',
                  label: 'Update trigger',
                  className: 'api-method patch',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-triggers-delete',
                  label: 'Delete trigger',
                  className: 'api-method delete',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-trigger-presets-events-search',
                  label: 'Search events for a trigger preset',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-triggers-events-search',
                  label: 'Search events for a trigger',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'html',
              value: 'People',
              className: 'sidebar-api-group',
              customProps: {
                tagGroup: 'People',
              },
            },
            {
              type: 'category',
              label: 'Departments',
              description:
                'List the departments in the Glean directory to use as usage limit targets.',
              customProps: {
                icon: 'building',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/platform-api/departments-overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-departments-list',
                  label: 'List departments',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-departments-get',
                  label: 'Get a department',
                  className: 'api-method get',
                },
              ],
            },
            {
              type: 'category',
              label: 'Users',
              description:
                'List the people in the Glean directory to use with other Platform APIs.',
              customProps: {
                icon: 'user',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/platform-api/users-overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-users-list',
                  label: 'List users',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-users-get',
                  label: 'Get user',
                  className: 'api-method get',
                },
              ],
            },
            {
              type: 'html',
              value: 'Account',
              className: 'sidebar-api-group',
              customProps: {
                tagGroup: 'Account',
              },
            },
            {
              type: 'category',
              label: 'Auth tokens',

              description:
                'Create short-lived tokens for anonymous search from the browser, such as with the Web SDK.',

              customProps: {
                icon: 'shield-check',
                iconSet: 'glean',
              },

              link: {
                type: 'doc',
                id: 'api/platform-api/auth-tokens-overview',
              },

              items: [
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-anonymous-auth-tokens-create',
                  label: 'Create an anonymous auth token',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'category',
              label: 'Usage',
              description:
                'Check your own usage limit headroom, and request more when you need it.',
              customProps: {
                icon: 'dollar-sign',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/platform-api/usage-overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-usage-limits-evaluate',
                  label: 'Evaluate usage limit headroom',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-usage-requests-create',
                  label: 'Submit a personal limit-increase request',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-usage-requests-get',
                  label: 'Get a personal limit-increase request',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-usage-requests-list',
                  label: 'List personal limit-increase requests',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-usage-search',
                  label: 'Search measured usage',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'html',
              value: 'Administration',
              className: 'sidebar-api-group',
              customProps: {
                tagGroup: 'Administration',
              },
            },
            {
              type: 'category',
              label: 'Agents',
              description:
                'List every agent in the workspace, including private and disabled agents.',
              customProps: {
                tag: 'Admin Agents',
                icon: 'agent',
                iconSet: 'glean',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-admin-agents-list',
                  label: 'List all agents',
                  className: 'api-method get',
                },
              ],
            },
            {
              type: 'category',
              label: 'IdP Groups',
              description:
                'List the identity provider groups that Glean loads from the directory.',
              customProps: {
                icon: 'users',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/platform-api/idp-groups-overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-admin-idp-groups-list',
                  label: 'List IdP groups',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-admin-idp-groups-get',
                  label: 'Get an IdP group',
                  className: 'api-method get',
                },
              ],
            },
            {
              type: 'category',
              label: 'OAuth clients',
              description:
                'List the static OAuth clients that admins created for the workspace.',
              customProps: {
                icon: 'share-2',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/platform-api/oauth-clients-overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-admin-oauth-clients-get',
                  label: 'Get an OAuth client',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-admin-oauth-clients-list',
                  label: 'List OAuth clients',
                  className: 'api-method get',
                },
              ],
            },
            {
              type: 'category',
              label: 'Usage',
              description:
                'Set workspace usage limits and settings, and resolve limit-increase requests.',
              customProps: {
                tag: 'Admin Usage',
                icon: 'dollar-sign',
                iconSet: 'glean',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-admin-usage-limits-batch',
                  label: 'Apply usage limit policies',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-admin-usage-limits-evaluate',
                  label: 'Evaluate administrative usage limit headroom',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-admin-usage-limits-list',
                  label: 'List usage limits',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-admin-usage-limits-reset',
                  label: 'Reset a usage limit',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-admin-usage-limits-upsert',
                  label: 'Upsert a usage limit',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-admin-usage-requests-create',
                  label: 'Submit an editable-agent limit-increase request',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-admin-usage-requests-get',
                  label: 'Get a billing limit-increase request',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-admin-usage-requests-list',
                  label: 'List the billing limit-increase request queue',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-admin-usage-requests-update',
                  label: 'Resolve a billing limit-increase request',
                  className: 'api-method patch',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-admin-usage-settings-get',
                  label: 'Get usage settings',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-admin-usage-settings-update',
                  label: 'Update usage settings',
                  className: 'api-method patch',
                },
                {
                  type: 'doc',
                  id: 'api/platform-api/platform-admin-usage-search',
                  label: 'Search workspace measured usage',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'link',
              href: 'https://developers.glean.com/oas/platform',
              label: 'OpenAPI Spec',
            },
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Client API',
      collapsible: false,
      collapsed: false,
      link: {
        type: 'doc',
        id: 'api/client-api/overview',
      },
      items: [
        {
          type: 'doc',
          id: 'api-info/client/getting-started/overview',
          label: 'Quickstart',
        },
        {
          type: 'category',
          label: 'Authentication',
          link: {
            type: 'doc',
            id: 'api-info/client/authentication/overview',
          },
          items: [
            {
              type: 'doc',
              id: 'api-info/client/authentication/glean-issued',
              label: 'Glean Tokens',
            },
            {
              type: 'doc',
              id: 'api-info/client/authentication/oauth',
              label: 'OAuth',
            },
            {
              type: 'doc',
              id: 'api-info/client/authentication/datasource-oauth',
              label: 'Datasource OAuth',
            },
          ],
        },
        {
          type: 'doc',
          id: 'api-info/client/getting-started/basic-usage',
          label: 'Usage Guide',
        },
        {
          type: 'category',
          label: 'Client API Reference',
          collapsible: false,
          collapsed: false,
          items: [
            {
              type: 'category',
              label: 'Activity',
              description:
                'Report document and search activity to improve relevance and recommendations.',
              customProps: {
                icon: 'Radio',
                iconSet: 'feather',
              },
              link: {
                type: 'doc',
                id: 'api/client-api/activity/overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/client-api/activity/activity',
                  label: 'Report document activity',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/activity/feedback',
                  label: 'Report client activity',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'category',
              label: 'Agents',
              description:
                'Discover, create, and run Glean agents from your applications.',
              customProps: {
                icon: 'agent',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/client-api/agents/overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/client-api/agents/get-agent',
                  label: 'Retrieve an agent',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/agents/get-agent-schemas',
                  label: "List an agent's schemas",
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/agents/search-agents',
                  label: 'Search agents',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/agents/create-and-stream-run',
                  label: 'Create an agent run and stream the response',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/agents/create-and-wait-run',
                  label: 'Create an agent run and wait for the response',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/agents/edit-agent',
                  label: 'Edit an agent',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/agents/create-agent',
                  label: 'Create an agent',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/agents/import-agent',
                  label: 'Import an agent',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'category',
              label: 'Announcements',
              description:
                'Create and manage targeted organizational announcements.',
              customProps: {
                icon: 'megaphone',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/client-api/announcements/overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/client-api/announcements/createannouncement',
                  label: 'Create Announcement',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/announcements/deleteannouncement',
                  label: 'Delete Announcement',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/announcements/updateannouncement',
                  label: 'Update Announcement',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'category',
              label: 'Answers',
              description:
                'Create and manage curated answers to frequently asked questions.',
              customProps: {
                icon: 'answer',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/client-api/answers/overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/client-api/answers/createanswer',
                  label: 'Create Answer',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/answers/deleteanswer',
                  label: 'Delete Answer',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/answers/editanswer',
                  label: 'Update Answer',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/answers/getanswer',
                  label: 'Read Answer',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/answers/listanswers',
                  label: 'List Answers',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'category',
              label: 'Authentication',
              description:
                'Create authentication tokens and verify datasource authorization.',
              customProps: {
                icon: 'Key',
                iconSet: 'feather',
              },
              link: {
                type: 'doc',
                id: 'api/client-api/authentication/overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/client-api/authentication/createauthtoken',
                  label: 'Create authentication token',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/authentication/checkdatasourceauth',
                  label: 'Check datasource authorization',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'category',
              label: 'Chat',
              description:
                'Build conversational experiences, manage chat history, and work with chat files.',
              customProps: {
                icon: 'message-with-sparkles',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/client-api/chat/overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/client-api/chat/chat',
                  label: 'Chat',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/chat/deleteallchats',
                  label: 'Deletes all saved Chats owned by a user',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/chat/deletechats',
                  label: 'Deletes saved Chats',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/chat/getchat',
                  label: 'Retrieves a Chat',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/chat/listchats',
                  label: 'Retrieves all saved Chats',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/chat/getchatapplication',
                  label: 'Gets the metadata for a custom Chat application',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/chat/uploadchatfiles',
                  label: 'Upload files for Chat.',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/chat/getchatfiles',
                  label: 'Get files uploaded by a user for Chat.',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/chat/deletechatfiles',
                  label: 'Delete files uploaded by a user for chat.',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/chat/chat-stream',
                  label: 'Chat',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/chat/get-chat-file',
                  label: 'Download a chat file',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/chat/get-image',
                  label: 'Download a document image',
                  className: 'api-method get',
                },
              ],
            },
            {
              type: 'category',
              label: 'Documents',
              description:
                'Retrieve document metadata and inspect document permissions.',
              customProps: {
                icon: 'file-text',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/client-api/documents/overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/client-api/documents/getdocpermissions',
                  label: 'Read document permissions',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/documents/getdocuments',
                  label: 'Read documents',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/documents/getdocumentsbyfacets',
                  label: 'Read documents by facets',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'category',
              label: 'Collections',
              description:
                'Create and manage curated collections of documents and resources.',
              customProps: {
                icon: 'Folder',
                iconSet: 'feather',
              },
              link: {
                type: 'doc',
                id: 'api/client-api/collections/overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/client-api/collections/listcollections',
                  label: 'List collections',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/collections/createcollection',
                  label: 'Create collection',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/collections/getcollection',
                  label: 'Get collection',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/collections/editcollection',
                  label: 'Edit collection',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/collections/deletecollection',
                  label: 'Delete collection',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/collections/addcollectionitems',
                  label: 'Add collection items',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/collections/editcollectionitem',
                  label: 'Edit collection item',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/collections/deletecollectionitem',
                  label: 'Delete collection item',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'category',
              label: 'Entities',
              description:
                'Retrieve people and other structured entities from your Glean instance.',
              customProps: {
                icon: 'Users',
                iconSet: 'feather',
              },
              link: {
                type: 'doc',
                id: 'api/client-api/entities/overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/client-api/entities/listentities',
                  label: 'List entities',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/entities/people',
                  label: 'Read people',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/entities/get-person-photo',
                  label: 'Get person photo',
                  className: 'api-method get',
                },
              ],
            },
            {
              type: 'category',
              label: 'Governance',
              description:
                'Manage governance policies, reports, document visibility, and findings exports.',
              customProps: {
                icon: 'Shield',
                iconSet: 'feather',
              },
              link: {
                type: 'doc',
                id: 'api/client-api/governance/overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/client-api/governance/getpolicy',
                  label: 'Gets specified policy',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/governance/updatepolicy',
                  label: 'Updates an existing policy',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/governance/listpolicies',
                  label: 'Lists policies',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/governance/createpolicy',
                  label: 'Creates new policy',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/governance/downloadpolicycsv',
                  label: 'Downloads violations CSV for policy',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/governance/createreport',
                  label: 'Creates new one-time report',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/governance/downloadreportcsv',
                  label: 'Downloads violations CSV for report',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/governance/getreportstatus',
                  label: 'Fetches report run status',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/governance/getdocvisibility',
                  label: 'Fetches documents visibility',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/governance/setdocvisibility',
                  label: 'Hide or unhide docs',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/governance/createfindingsexport',
                  label: 'Creates findings export',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/governance/deletefindingsexport',
                  label: 'Deletes findings export',
                  className: 'api-method delete',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/governance/downloadfindingsexport',
                  label: 'Downloads findings export',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/governance/listfindingsexports',
                  label: 'Lists findings exports',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/governance/createguardrailsviolationsexport',
                  label: 'Creates guardrails violations export',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/governance/downloadguardrailsviolationsexport',
                  label: 'Downloads guardrails violations export',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/governance/getguardrailsviolationsexport',
                  label: 'Gets guardrails violations export',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/governance/listguardrailsviolationsexports',
                  label: 'Lists guardrails violations exports',
                  className: 'api-method get',
                },
              ],
            },
            {
              type: 'category',
              label: 'Insights',
              description:
                'Retrieve aggregated usage insights about users, queries, and content.',
              customProps: {
                icon: 'insights',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/client-api/insights/overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/client-api/insights/insights',
                  label: 'Read insights',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'category',
              label: 'Messages',
              description:
                'Retrieve messages from connected chat and messaging platforms.',
              customProps: {
                icon: 'MessageCircle',
                iconSet: 'feather',
              },
              link: {
                type: 'doc',
                id: 'api/client-api/messages/overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/client-api/messages/messages',
                  label: 'Read messages',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'category',
              label: 'Pins',
              description:
                'Create and manage pinned results for important search queries.',
              customProps: {
                icon: 'pin',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/client-api/pins/overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/client-api/pins/editpin',
                  label: 'Update pin',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/pins/getpin',
                  label: 'Read pin',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/pins/listpins',
                  label: 'List pins',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/pins/pin',
                  label: 'Create pin',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/pins/unpin',
                  label: 'Delete pin',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'category',
              label: 'Search',
              description:
                'Search connected content, autocomplete queries, and retrieve personalized feeds.',
              customProps: {
                icon: 'search',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/client-api/search/overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/client-api/search/adminsearch',
                  label: 'Search the index (admin)',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/search/autocomplete',
                  label: 'Autocomplete',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/search/feed',
                  label: 'Feed of documents and events',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/search/recommendations',
                  label: 'Recommend documents',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/search/search',
                  label: 'Search',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'category',
              label: 'Shortcuts',
              description:
                'Create and manage shortcuts to frequently used queries and resources.',
              customProps: {
                icon: 'golink',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/client-api/shortcuts/overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/client-api/shortcuts/createshortcut',
                  label: 'Create shortcut',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/shortcuts/deleteshortcut',
                  label: 'Delete shortcut',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/shortcuts/getshortcut',
                  label: 'Read shortcut',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/shortcuts/listshortcuts',
                  label: 'List shortcuts',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/shortcuts/updateshortcut',
                  label: 'Update shortcut',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'category',
              label: 'Summarize',
              description:
                'Generate concise AI summaries of documents and organizational content.',
              customProps: {
                icon: 'FileText',
                iconSet: 'feather',
              },
              link: {
                type: 'doc',
                id: 'api/client-api/summarize/overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/client-api/summarize/summarize',
                  label: 'Summarize documents',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'category',
              label: 'Tools',
              description:
                'Discover and execute tools and authorize external integrations.',
              customProps: {
                icon: 'tools',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/client-api/tools/overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/client-api/tools/list-available-tools',
                  label: 'List available tools',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/tools/execute-the-specified-tool',
                  label: 'Execute the specified tool',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/tools/authorize-action-pack',
                  label:
                    'Start the OAuth authorization flow for an action pack.',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/tools/get-action-pack-auth-status',
                  label:
                    'Get end-user authentication status for an action pack.',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/tools/authorize-tool-server',
                  label:
                    'Start the OAuth authorization flow for a tool server.',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/tools/get-tool-server-auth-status',
                  label:
                    'Get end-user authentication status for a tool server.',
                  className: 'api-method get',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/tools/get-tool-server-tools',
                  label: 'Get tool definitions from a tool server.',
                  className: 'api-method get',
                },
              ],
            },
            {
              type: 'category',
              label: 'Verification',
              description:
                'Create and manage content verification reminders and workflows.',
              customProps: {
                icon: 'CheckSquare',
                iconSet: 'feather',
              },
              link: {
                type: 'doc',
                id: 'api/client-api/verification/overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/client-api/verification/addverificationreminder',
                  label: 'Create verification',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/verification/listverifications',
                  label: 'List verifications',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/client-api/verification/verify',
                  label: 'Update verification',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'link',
              href: 'https://developers.glean.com/oas/client',
              label: 'OpenAPI Spec',
            },
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Indexing API',
      collapsible: false,
      collapsed: false,
      link: {
        type: 'doc',
        id: 'api/indexing-api/indexing-overview',
      },
      items: [
        {
          type: 'doc',
          id: 'api-info/indexing/getting-started/overview',
          label: 'Quickstart',
        },
        {
          type: 'doc',
          id: 'api-info/indexing/authentication/overview',
          label: 'Authentication',
        },
        {
          type: 'doc',
          id: 'api-info/indexing/getting-started/setup-datasource',
          label: 'Set Up a Datasource',
        },
        {
          type: 'doc',
          id: 'api-info/indexing/getting-started/index-documents',
          label: 'Index Documents',
        },
        {
          type: 'category',
          label: 'Guides',
          collapsible: false,
          collapsed: false,
          items: [
            {
              type: 'category',
              label: 'Custom Metadata',
              link: {
                type: 'doc',
                id: 'api-info/indexing/custom-metadata/overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api-info/indexing/custom-metadata/authentication',
                  label: 'Custom Metadata Authentication',
                },
                {
                  type: 'doc',
                  id: 'api-info/indexing/custom-metadata/schema-management',
                  label: 'Schema Management',
                },
                {
                  type: 'doc',
                  id: 'api-info/indexing/custom-metadata/indexing-metadata',
                  label: 'Indexing Metadata',
                },
                {
                  type: 'doc',
                  id: 'api-info/indexing/custom-metadata/querying',
                  label: 'Querying',
                },
                {
                  type: 'doc',
                  id: 'api-info/indexing/custom-metadata/custom-properties-vs-custom-metadata',
                  label: 'Custom Properties vs Custom Metadata',
                },
              ],
            },
            {
              type: 'category',
              label: 'Configure Datasources',
              items: [
                {
                  type: 'doc',
                  id: 'api-info/indexing/datasource/custom-properties',
                  label: 'Custom Properties',
                },
                {
                  type: 'doc',
                  id: 'api-info/indexing/datasource/test-datasource',
                  label: 'Test Datasource',
                },
                {
                  type: 'doc',
                  id: 'api-info/indexing/datasource/category',
                  label: 'Category',
                },
                {
                  type: 'doc',
                  id: 'api-info/indexing/datasource/rendering-search-results',
                  label: 'Rendering Search Results',
                },
              ],
            },
            {
              type: 'category',
              label: 'Troubleshooting',
              items: [
                {
                  type: 'doc',
                  id: 'api-info/indexing/debugging/datasource-config',
                  label: 'Datasource Config',
                },
                {
                  type: 'doc',
                  id: 'api-info/indexing/debugging/datasource-status',
                  label: 'Datasource Status',
                },
                {
                  type: 'doc',
                  id: 'api-info/indexing/debugging/datasource-document',
                  label: 'Datasource Document',
                },
                {
                  type: 'doc',
                  id: 'api-info/indexing/debugging/datasource-user',
                  label: 'Datasource User',
                },
                {
                  type: 'doc',
                  id: 'api-info/indexing/debugging/document-access',
                  label: 'Document Access',
                },
                {
                  type: 'doc',
                  id: 'api-info/indexing/debugging/document-count',
                  label: 'Document Count',
                },
              ],
            },
            {
              type: 'category',
              label: 'Documents',
              items: [
                {
                  type: 'doc',
                  id: 'api-info/indexing/documents/activity',
                  label: 'Activity',
                },
                {
                  type: 'doc',
                  id: 'api-info/indexing/documents/permissions',
                  label: 'Permissions',
                },
                {
                  type: 'doc',
                  id: 'api-info/indexing/documents/bulk-indexing',
                  label: 'Bulk Indexing',
                },
                {
                  type: 'doc',
                  id: 'api-info/indexing/documents/bulk-upload-model',
                  label: 'Bulk Upload Model',
                },
                {
                  type: 'doc',
                  id: 'api-info/indexing/documents/document-model',
                  label: 'Document Model',
                },
                {
                  type: 'doc',
                  id: 'api-info/indexing/documents/supported-mimetypes',
                  label: 'Supported MIME Types',
                },
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'Indexing API Reference',
          collapsible: false,
          collapsed: false,
          items: [
            {
              type: 'category',
              label: 'Authentication',
              description:
                'Manage the authentication tokens used to authorize Indexing API requests.',
              customProps: {
                icon: 'Shield',
                iconSet: 'feather',
              },
              link: {
                type: 'doc',
                id: 'api/indexing-api/authentication-overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/indexing-api/rotate-token',
                  label: 'Rotate token',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'category',
              label: 'Custom Metadata',
              description:
                'Attach custom metadata to indexed documents and manage metadata schemas.',
              customProps: {
                icon: 'Tag',
                iconSet: 'feather',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/indexing-api/add-or-update-custom-metadata',
                  label: 'Add or update custom metadata',
                  className: 'api-method put',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/create-or-update-metadata-schema',
                  label: 'Create or update metadata schema',
                  className: 'api-method put',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/remove-custom-metadata',
                  label: 'Remove custom metadata',
                  className: 'api-method delete',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/remove-metadata-schema',
                  label: 'Remove metadata schema',
                  className: 'api-method delete',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/retrieve-metadata-schema',
                  label: 'Retrieve metadata schema',
                  className: 'api-method get',
                },
              ],
            },
            {
              type: 'category',
              label: 'Datasources',
              description:
                'Create, configure, and manage the datasources that hold your content.',
              customProps: {
                icon: 'Database',
                iconSet: 'feather',
              },
              link: {
                type: 'doc',
                id: 'api/indexing-api/datasources-overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/indexing-api/add-or-update-datasource',
                  label: 'Add or update datasource',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/get-datasource-config',
                  label: 'Get datasource config',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/submit-datasource-data',
                  label: 'Submit datasource data',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'category',
              label: 'Documents',
              description:
                'Index documents individually or in bulk, then update permissions and remove stale content.',
              customProps: {
                icon: 'file-text',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/indexing-api/documents-overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/indexing-api/index-document',
                  label: 'Index document',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/index-documents',
                  label: 'Index documents',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/bulk-index-documents',
                  label: 'Bulk index documents',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/update-document-permissions',
                  label: 'Update document permissions',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/schedules-the-processing-of-uploaded-documents',
                  label: 'Schedules the processing of uploaded documents',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/delete-document',
                  label: 'Delete document',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'category',
              label: 'People',
              description:
                "Index employees and teams used by Glean's people directory and retrieval experiences.",
              customProps: {
                icon: 'users',
                iconSet: 'glean',
              },
              link: {
                type: 'doc',
                id: 'api/indexing-api/people-overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/indexing-api/index-employee',
                  label: 'Index employee',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/bulk-index-employees',
                  label: 'Bulk index employees',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/schedules-the-processing-of-uploaded-employees-and-teams',
                  label:
                    'Schedules the processing of uploaded employees and teams',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/delete-employee',
                  label: 'Delete employee',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/index-team',
                  label: 'Index team',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/delete-team',
                  label: 'Delete team',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/bulk-index-teams',
                  label: 'Bulk index teams',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'category',
              label: 'Permissions',
              description:
                'Index users, groups, and memberships that control access to indexed content.',
              customProps: {
                icon: 'Lock',
                iconSet: 'feather',
              },
              link: {
                type: 'doc',
                id: 'api/indexing-api/permissions-overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/indexing-api/index-user',
                  label: 'Index user',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/bulk-index-users',
                  label: 'Bulk index users',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/index-group',
                  label: 'Index group',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/bulk-index-groups',
                  label: 'Bulk index groups',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/index-membership',
                  label: 'Index membership',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/bulk-index-memberships-for-a-group',
                  label: 'Bulk index memberships for a group',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/schedules-the-processing-of-group-memberships',
                  label: 'Schedules the processing of group memberships',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/delete-user',
                  label: 'Delete user',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/delete-group',
                  label: 'Delete group',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/delete-membership',
                  label: 'Delete membership',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/beta-users',
                  label: 'Beta users',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'category',
              label: 'Shortcuts',
              description:
                'Create and manage search shortcuts for frequently used queries, tools, and resources.',
              customProps: {
                icon: 'Link',
                iconSet: 'feather',
              },
              link: {
                type: 'doc',
                id: 'api/indexing-api/shortcuts-overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/indexing-api/bulk-index-external-shortcuts',
                  label: 'Bulk index external shortcuts',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/upload-shortcuts',
                  label: 'Upload shortcuts',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'category',
              label: 'Troubleshooting',
              description:
                'Debug indexing operations, verify data integrity, and monitor processing status.',
              customProps: {
                icon: 'Tool',
                iconSet: 'feather',
              },
              link: {
                type: 'doc',
                id: 'api/indexing-api/troubleshooting-overview',
              },
              items: [
                {
                  type: 'doc',
                  id: 'api/indexing-api/check-document-access',
                  label: 'Check document access',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/get-document-upload-and-indexing-status',
                  label: 'Get document upload and indexing status',
                  className: 'menu__list-item--deprecated api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/get-document-count',
                  label: 'Get document count',
                  className: 'menu__list-item--deprecated api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/get-user-count',
                  label: 'Get user count',
                  className: 'menu__list-item--deprecated api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/get-datasource-status',
                  label: 'Get datasource status',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/get-document-information',
                  label: 'Get document information',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/get-document-lifecycle-events',
                  label: 'Get document lifecycle events',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/get-information-of-a-batch-of-documents',
                  label: 'Get information of a batch of documents',
                  className: 'api-method post',
                },
                {
                  type: 'doc',
                  id: 'api/indexing-api/get-user-information',
                  label: 'Get user information',
                  className: 'api-method post',
                },
              ],
            },
            {
              type: 'link',
              href: 'https://developers.glean.com/oas/indexing',
              label: 'OpenAPI Spec',
            },
          ],
        },
      ],
    },
  ],
};

export default baseSidebars;
