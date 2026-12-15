export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8219" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-821-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.assemblylineschedulinglogisticscoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8219" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-8219 Assembly Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for assembly-line scheduling and supply-coordination practice covering crew management, task dispatch, logistics tracking, and governor-gated actor oversight for ISCO-08 8219 (Assemb" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/assembly-line-scheduling-logistics-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AssemblyCrew": "entityId",
  "AssemblyTask": "entityId",
  "LogisticsShipment": "entityId",
  "GovernorPolicy": "entityId",
  "CoordinationActor": "entityId",
  "SafetyAuditEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "dispatch-assembly-task": {
    "objectType": "AssemblyTask",
    "primaryKey": "entityId"
  },
  "complete-assembly-task": {
    "objectType": "AssemblyTask",
    "primaryKey": "entityId"
  },
  "register-logistics-shipment": {
    "objectType": "LogisticsShipment",
    "primaryKey": "entityId"
  },
  "enforce-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "record-safety-audit": {
    "objectType": "SafetyAuditEntry",
    "primaryKey": "entityId"
  },
  "restart-coordination-actor": {
    "objectType": "CoordinationActor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
