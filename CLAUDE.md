# TelemetryOS Application

**Application:** Name Rotator

## Skills (REQUIRED)

**IMPORTANT:** You MUST invoke the `skill` MCP tool BEFORE writing code for any of these tasks, and invoke `testing` AFTER building views. Available skills and their descriptions are listed in the tool's description — use `ToolSearch("skill")` to see them.

**Never write Render layouts, Settings components, or proxy.fetch code without invoking the relevant skill first.**

## MCP Tools

The `tos` MCP server exposes tools for interacting with the running Developer App. Use `ToolSearch("tos")` to discover all available tools and their parameters.

Tool categories:
- **Visual** — screenshot mount points, set aspect ratio / background / color scheme for testing responsive layouts
- **Store** — read, write, and inspect store values across scopes to test data flows
- **DOM** — click elements, fill inputs, read text, and evaluate JS in mount points
- **Logs** — read console output, dev server stderr, and internal utility logs for debugging
- **Lifecycle** — reload the window, restart the dev server, clear all stub data
- **Project** — check which projects are currently open in the Developer App

## Development Workflow

1. **Check if the project is already open** — use the `list_open_projects` MCP tool. The project is usually already running in the Developer App.
2. **If not open** — run `tos dev` (or `npm run dev`) to open it.
3. **During development** — use `dev_server_logs` and `console_logs` MCP tools to check for TypeScript and runtime errors. The dev server provides HMR and shows compilation errors in real time. Do not run `npm run build` during development.
4. **Testing** — invoke `skill(name: "testing")` and test all views: screenshots at multiple aspect ratios, settings UI, data sync, and edge cases.
5. **Final verification** — run `npm run build` once at the end for a clean TypeScript + production build pass.

The dev server runs on a dynamic port assigned by the app (`$PORT` in `telemetry.config.json`) — there is no fixed URL. The Render mount point is in a resizable canvas pane. The Settings mount point is in the right sidebar. The Web mount point (if configured) appears as a tab.

## Documentation

- [SDK Getting Started](https://docs.telemetryos.com/docs/sdk-getting-started)
- [SDK Method Reference](https://docs.telemetryos.com/docs/sdk-method-reference)
- [Building Applications](https://docs.telemetryos.com/docs/applications)
