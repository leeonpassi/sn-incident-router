import { Acl, ApplicationMenu, BusinessRule, Record, RestMessage, Role, StringColumn, Table } from '@servicenow/sdk/core'

export const requester = Role({
    name: 'x_lab_handoff.requester',
    description: 'Submit Incident Handoff requests and read own results',
})

export const x_lab_handoff_request = Table({
    name: 'x_lab_handoff_request',
    label: 'Incident Handoff Request',
    accessibleFrom: 'package_private',
    allowWebServiceAccess: false,
    createAccessControls: false,
    schema: {
        incident_number: StringColumn({ label: 'Incident number', maxLength: 28, mandatory: true }),
        symptom: StringColumn({ label: 'Sanitized incident summary', maxLength: 1200, mandatory: true }),
        stage: StringColumn({ label: 'Processing state', maxLength: 40, readOnly: true, default: 'queued' }),
        outcome: StringColumn({ label: 'Advisory result', maxLength: 8000, readOnly: true }),
        trace_id: StringColumn({ label: 'API trace ID', maxLength: 64, readOnly: true }),
    },
})

Acl({ $id: Now.ID['submit'], type: 'record', table: 'x_lab_handoff_request', operation: 'create', roles: [requester] })
Acl({ $id: Now.ID['own'], type: 'record', table: 'x_lab_handoff_request', operation: 'read', roles: [requester],
    script: 'answer = current.getValue("sys_created_by") == gs.getUserName();' })
Acl({ $id: Now.ID['no-edit'], type: 'record', table: 'x_lab_handoff_request', operation: 'write', script: 'answer = false;' })
Acl({ $id: Now.ID['no-delete'], type: 'record', table: 'x_lab_handoff_request', operation: 'delete', script: 'answer = false;' })

const menu = ApplicationMenu({ $id: Now.ID['menu'], title: 'Incident Handoff', roles: [requester], active: true })
Record({
    $id: Now.ID['list'], table: 'sys_app_module',
    data: { title: 'Requests', application: menu, link_type: 'LIST', name: 'x_lab_handoff_request',
            roles: ['x_lab_handoff.requester'], active: true, order: 100 },
})

RestMessage({
    $id: Now.ID['gateway'], name: 'Incident Handoff',
    endpoint: 'https://gateway.invalid/handoff',
    functions: [{ name: 'submit', httpMethod: 'POST', endpoint: 'https://gateway.invalid/handoff' }],
})

BusinessRule({
    $id: Now.ID['initialize'], name: 'Clear caller-supplied results', table: 'x_lab_handoff_request',
    action: ['insert'], when: 'before', active: true, order: 100,
    script: "current.setValue('stage', 'queued'); current.setValue('outcome', ''); current.setValue('trace_id', '');",
})

BusinessRule({
    $id: Now.ID['dispatch'], name: 'Dispatch Incident Handoff', table: 'x_lab_handoff_request',
    action: ['insert'], when: 'async', active: true, order: 200,
    script: Now.include('../server/dispatch.server.js'),
})
