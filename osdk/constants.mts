export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7412" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-741-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.elecmechservicecoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7412" as const;
export const ONTOLOGY_DISPLAY_NAME = "Electrical Mechanics & Fitters Service Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7412: an electrical mechanics and fitting service scheduling and supply-coordination practice governed by a governor-gated actor with audit-ledger traceability." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/elecmech-service-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ServiceCall": "entityId",
  "TechnicianRecord": "entityId",
  "PartsOrder": "entityId",
  "GovernorDecision": "entityId",
  "CrewAssignment": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "dispatch-service-call": {
    "objectType": "ServiceCall",
    "primaryKey": "entityId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "fulfill-parts-order": {
    "objectType": "PartsOrder",
    "primaryKey": "entityId"
  },
  "confirm-crew-assignment": {
    "objectType": "CrewAssignment",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
