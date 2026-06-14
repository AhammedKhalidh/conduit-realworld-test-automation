# Agent Roles and Handoffs

## Roles

- ArchitectAgent: designs test architecture and file/module plan
- PlaywrightRecorderAgent: captures raw browser interactions
- ConversionAgent: converts raw Playwright scripts to Serenity/JS Screenplay tasks
- ApiTestAgent: writes API specs for core CRUD/auth/boundaries
- E2ETestAgent: writes focused web E2E flows
- BoundaryTestAgent: probes negative and edge-case scenarios
- ReportAgent: validates quality gates and generates Serenity BDD reports

## Handoff Contract

Use this block between agent phases:

```text
HANDOFF FROM: <AgentName>
HANDOFF TO: <AgentName>
INPUT FILES: [list]
NEXT ACTION: [required step]
CONTEXT: [runtime ids, tokens, selectors, slugs]
```

## Quality Gates

- TypeScript compiles
- Task factory methods exist
- No expect/assert in tasks/interactions
- Unique test data used
- Business-readable spec names
- No hardcoded token literals
