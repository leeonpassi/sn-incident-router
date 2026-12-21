> For the native request workflow use the [Now SDK guide](NOW-SDK.md). This page covers an optional Flow Designer alternative. Reuse the packaged REST message if installed. Avoid duplicate triggers.

# ServiceNow integration guide

## Configure in a sandbox

1. Deploy the API behind an authenticated HTTPS address reachable from the instance or a configured MID Server. The instance cannot use your laptop's loopback address.
2. Create an outbound REST Message named **Incident handoff** with a method named **submit** using POST against the service base URL plus **/handoff**. Configure a trusted gateway to map the authenticated integration identity to the **ops** bearer token. Strip caller-supplied authorization at that boundary. Never embed keys in scripts.
3. Create a background Flow Designer action with a Script step. Copy [action.js](../servicenow/action.js) and declare the inputs below using strings unless specified. Require the inputs before execution. Define outputs status (integer), trace (string) and result (string). Keep execution details restricted.
4. Branch on HTTP status before parsing result. An empty result or transport exception must go to the manual exception path. Preserve the trace for support. Treat response strings as untrusted data. The sample has no record writes.

## Input mapping and acceptance

Trigger on an analyst handoff request. Map incident.number and incident.short_description. Set cloud_approved from a server-side policy boolean with a default of false. Use a stable operation_id per handoff, such as the sys_id of a dedicated handoff task. Use a field credential for permanently local-only callers.

Show draft and provider in an analyst-only review step. Require comparison with the incident before the analyst decides whether to copy anything. A 503 routes to manual handoff. Repeating a successful operation must return the original draft. Change the text under the same key and expect 409.

## Change control

Validate the named message and action against synthetic records in subproduction. Verify that the least-privileged integration identity cannot invoke unrelated protected routes. Review timeout behavior, access logs and data retention. Disable the flow trigger to roll back. Reconcile in-flight records before removing the integration credential.

The adapter uses the [ServiceNow RESTMessageV2 API](https://www.servicenow.com/docs/r/api-reference/server-api-reference/c_RESTMessageV2API.html). The JavaScript is a deployment template. Instance configuration, scope permissions and connectivity must be verified separately.
