# Incident Handoff on ServiceNow

## Business scenario

A shift lead needs a short printer outage handoff. Create a request with incident_number INC123 and symptom "Store printers offline since 09:00". The rule always sends restricted classification. The field credential permits only local inference. Ensure Ollama is reachable from the container. Expect a draft marked for analyst review. Compare claims against the incident. Never copy a speculative cause or commitment into work notes. Track accepted drafts and analyst corrections.

## Boundaries

The [Fluent definition](../servicenow/src/fluent/workflow.now.ts) creates application **Incident Handoff**, scope `x_lab_handoff`, table `x_lab_handoff_request`, requester role `x_lab_handoff.requester`, four record ACLs, menu, list module, two insert rules and one outbound REST message. It does not extend Task, read other tables or modify source records. Inputs are manually supplied. Record numbers are identifiers, not proof of source access. Use synthetic data until your integration verifies source authorization.

The before rule clears submitted outcomes. The [asynchronous rule](../servicenow/src/server/dispatch.server.js) reads the enable property and sends a minimal POST with the record sys_id as Idempotency-Key. The API stores domain state separately. The rule records a summary and correlation ID. The completed state means processing ended, never that an action was approved. The read ACL checks sys_created_by against the current username. Requesters have create and own-record read access by design. Update and delete are denied to ordinary users. Verify administrator behavior and effective inherited permissions on your instance.

## Build and package

From the repository root with Node and npm installed run the following. The pinned SDK is 4.14.0. Commit generated Fluent keys so upgrades retain stable identities.

```sh
cd servicenow
npm ci
npm run build
node --test dispatch.test.cjs
npx --no-install now-sdk pack
```

The generated archive is in target/. Use the SDK for installation. The ZIP is not an update set. The tests exercise the compiled XML script using simulated platform APIs. They cannot verify instance ACL evaluation, asynchronous scheduling or actual connectivity.

## Subproduction setup

1. Confirm the assigned vendor prefix, unique scope and scope ID before first install. The x_lab prefix is for demonstration. If a different scope is required, update the config, schema, roles, scripts and tests together before creating the application. Check custom table entitlements and scope availability.
2. Start the [Python service](DEPLOY.md). Provide a trusted HTTPS gateway reachable from the instance or an appropriately configured MID Server. The gateway must authenticate the platform, restrict POST to **/handoff** and inject the **field** bearer token. Never trust a caller-supplied role. Avoid logging request content.
3. With an existing authenticated subproduction alias, run `npm run deploy -- --auth YOUR_SUBPROD_ALIAS` inside servicenow/. Verify the target before executing. No credentials are bundled.
4. Assign `x_lab_handoff.requester` to two test users. Open **Incident Handoff → Requests → New**. Submit the example. With the property absent expect held, no HTTP call. Confirm the second user cannot read the first user's record, edit results or delete a record. Verify a user without the role cannot create requests. Test both forms and direct record URLs.
5. Configure the **Incident Handoff** outbound message and **submit** method. Replace both gateway.invalid endpoints with the approved URL ending in /handoff. Configure platform authentication to the gateway through an instance-managed credential. Verify the resolved method endpoint after every package update. The placeholder is intentionally unusable.
6. Create the scoped system property `x_lab_handoff.enabled` with value true only after the gateway and roles are tested. Submit a new request. Held records are never replayed automatically. Refresh the list after asynchronous processing. Compare the trace ID with the API logs and check the business outcome above.
7. Simulate a 503. Expect failed with a sanitized error. Reconcile the original sys_id with the service before resubmission. A new record means a new operation. If records remain queued, inspect the asynchronous job logs and update permissions.

## Rollback

Set `x_lab_handoff.enabled` to false, drain in-flight requests and disable the dispatch rule if needed. Retain request history. Restore the previous package and matching API snapshot after checking schema compatibility. Avoid destructive reinstall. Review endpoint overrides and credential mappings before re-enabling.

See [ServiceNow Fluent](https://www.servicenow.com/docs/r/api-reference/servicenow-fluent.html) and the [RESTMessageV2 API](https://www.servicenow.com/docs/r/api-reference/server-api-reference/c_RESTMessageV2API.html).
