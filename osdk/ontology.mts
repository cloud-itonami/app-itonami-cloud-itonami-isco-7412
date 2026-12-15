import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7412 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objServiceCall = defineObject({
  apiName: "ServiceCall",
  displayName: "Service Call",
  pluralDisplayName: "Service Calls",
  description: "A field-service request logged by an electrical mechanic/fitter crew for installation, repair, or maintenance work at a site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    callReference: str(),
    siteAddress: str(),
    faultDescription: str(),
    priorityLevel: int(),
    openedAt: ts(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTechnicianRecord = defineObject({
  apiName: "TechnicianRecord",
  displayName: "Technician Record",
  pluralDisplayName: "Technician Records",
  description: "An individual electrical mechanic or fitter with credentials, certifications, and scheduling availability tracked by the coordination robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    technicianName: str(),
    licenseNumber: str(),
    certificationLevel: int(),
    currentAvailability: bool(),
    lastInspectionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPartsOrder = defineObject({
  apiName: "PartsOrder",
  displayName: "Parts Order",
  pluralDisplayName: "Parts Orders",
  description: "A supply-coordination order for electrical components, fittings, or materials required to complete a service call.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderReference: str(),
    componentDescription: str(),
    quantity: int(),
    estimatedCost: dbl(),
    orderedAt: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An audit-ledger entry produced by the ElecMechGovernor when it approves, holds, or escalates a service-coordination action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionCode: str(),
    governorRationale: str(),
    decidedAt: ts(),
    requiresApproval: bool(),
    safetyScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewAssignment = defineObject({
  apiName: "CrewAssignment",
  displayName: "Crew Assignment",
  pluralDisplayName: "Crew Assignments",
  description: "A scheduling record that binds one or more technicians to a service call for a specific time window.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assignmentCode: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    estimatedDuration: int(),
    isConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only record in the audit ledger capturing state transitions in the ElecMechActor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineStage: str(),
    actorNodeId: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkServiceCallHasTechnician = defineLink({
  apiName: "serviceCallHasTechnician",
  one: {
    object: objServiceCall,
    metadata: {
      apiName: "technicianRecords",
      displayName: "technicianRecords",
      pluralDisplayName: "technicianRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTechnicianRecord,
    metadata: {
      apiName: "serviceCalls",
      displayName: "serviceCalls",
      pluralDisplayName: "serviceCalls",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServiceCallRequiresParts = defineLink({
  apiName: "serviceCallRequiresParts",
  one: {
    object: objServiceCall,
    metadata: {
      apiName: "partsOrders",
      displayName: "partsOrders",
      pluralDisplayName: "partsOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPartsOrder,
    metadata: {
      apiName: "serviceCalls",
      displayName: "serviceCalls",
      pluralDisplayName: "serviceCalls",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrewAssignmentBindsTechnician = defineLink({
  apiName: "crewAssignmentBindsTechnician",
  one: {
    object: objCrewAssignment,
    metadata: {
      apiName: "technicianRecords",
      displayName: "technicianRecords",
      pluralDisplayName: "technicianRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTechnicianRecord,
    metadata: {
      apiName: "crewAssignments",
      displayName: "crewAssignments",
      pluralDisplayName: "crewAssignments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionGovernsServiceCall = defineLink({
  apiName: "governorDecisionGovernsServiceCall",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "serviceCalls",
      displayName: "serviceCalls",
      pluralDisplayName: "serviceCalls",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceCall,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerRecordsGovernorDecision = defineLink({
  apiName: "auditLedgerRecordsGovernorDecision",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDispatchServiceCall = defineCreateObjectAction({
  objectType: objServiceCall,
  apiName: "dispatch-service-call",
  displayName: "Dispatch Service Call",
  description: "Assigns a technician and schedules a crew visit for an open service call, triggering the actor pipeline from :intake through :advise.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    callReference: reqStr(),
    siteAddress: reqStr(),
    faultDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Provides human-in-the-loop approval for a governor decision that was escalated via :request-approval, allowing the pipeline to proceed to :commit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionCode: reqStr(),
    governorRationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillPartsOrder = defineCreateObjectAction({
  objectType: objPartsOrder,
  apiName: "fulfill-parts-order",
  displayName: "Fulfill Parts Order",
  description: "Marks a parts order as fully received and updates the supply-coordination state for the associated service call.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderReference: reqStr(),
    componentDescription: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmCrewAssignment = defineCreateObjectAction({
  objectType: objCrewAssignment,
  apiName: "confirm-crew-assignment",
  displayName: "Confirm Crew Assignment",
  description: "Records technician confirmation of a scheduled crew assignment, updating availability and scheduling state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assignmentCode: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Marks an audit ledger entry as immutable, preventing further modification and ensuring audit-trail integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineStage: reqStr(),
    actorNodeId: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
