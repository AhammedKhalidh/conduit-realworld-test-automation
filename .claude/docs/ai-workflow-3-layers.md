# AI Workflow: 3 Layers

Use this as the default operating model for AI-assisted test development.

## Layer 1: Intent

Define success before writing code.

Required inputs:
- business outcome and scope for this change
- constraints: Screenplay pattern, no assertions in tasks/interactions, unique runtime data, no hardcoded JWTs
- acceptance checks (what must pass)

Output of Layer 1:
- a short implementation target with explicit done criteria

## Layer 2: Execution

Implement in small, composable slices.

Required practices:
- one responsibility per task/interaction/question file
- business-readable Task.where labels
- assertions only in spec files with Ensure.that(...)
- store runtime values in notes() where needed

Output of Layer 2:
- minimal code changes mapped to the acceptance checks from Layer 1

## Layer 3: Verification

Prove behavior with automated feedback loops.

Required checks after meaningful edits:
- npx tsc --noEmit
- npx jasmine --config=jasmine.json (or narrower api/web config first)
- npx serenity-bdd run when validating reporting or full suite behavior

If failures occur:
- fix the smallest root cause first
- re-run the narrowest failing command, then broader checks
