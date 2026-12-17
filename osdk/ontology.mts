import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objAssemblyCrew = defineObject({
  apiName: "AssemblyCrew",
  displayName: "Assembly Crew",
  pluralDisplayName: "Assembly Crews",
  description: "A registered crew of assemblers operating on a production line under the governor-gated actor system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    headcount: int(),
    shiftStart: ts(),
    shiftEnd: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssemblyTask = defineObject({
  apiName: "AssemblyTask",
  displayName: "Assembly Task",
  pluralDisplayName: "Assembly Tasks",
  description: "A discrete assembly operation assigned to a crew member, representing work not elsewhere classified under ISCO-08 8219.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskCode: str(),
    estimatedDurationMinutes: int(),
    hazardLevel: dbl(),
    isCompleted: bool(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLogisticsShipment = defineObject({
  apiName: "LogisticsShipment",
  displayName: "Logistics Shipment",
  pluralDisplayName: "Logistics Shipments",
  description: "A supply-coordination shipment tracking parts and materials moving to or from the assembly line.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackingNumber: str(),
    originFacility: str(),
    destinationLine: str(),
    weightKg: dbl(),
    shippedAt: ts(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A governance rule enforced by the AssemblyCoordGovernor to gate actor actions and ensure safety and continuity compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    policyCategory: str(),
    enforcementLevel: str(),
    isActive: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoordinationActor = defineObject({
  apiName: "CoordinationActor",
  displayName: "Coordination Actor",
  pluralDisplayName: "Coordination Actors",
  description: "An autonomous scheduling and logistics coordination actor operating under the governor-gated state graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    stateGraphNode: str(),
    uptimeSeconds: int(),
    lastHeartbeat: ts(),
    isHealthy: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyAuditEntry = defineObject({
  apiName: "SafetyAuditEntry",
  displayName: "Safety Audit Entry",
  pluralDisplayName: "Safety Audit Entrys",
  description: "An immutable audit-ledger record documenting a safety inspection or incident review on the assembly line.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditType: str(),
    findingsSummary: str(),
    riskScore: dbl(),
    auditedAt: ts(),
    requiresFollowUp: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewAssignedTasks = defineLink({
  apiName: "crewAssignedTasks",
  one: {
    object: objAssemblyCrew,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssemblyTask,
    metadata: {
      apiName: "assignedCrew",
      displayName: "assignedCrew",
      pluralDisplayName: "assignedCrew",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskRequiresShipment = defineLink({
  apiName: "taskRequiresShipment",
  one: {
    object: objAssemblyTask,
    metadata: {
      apiName: "requiredShipments",
      displayName: "requiredShipments",
      pluralDisplayName: "requiredShipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLogisticsShipment,
    metadata: {
      apiName: "fulfillsTask",
      displayName: "fulfillsTask",
      pluralDisplayName: "fulfillsTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorEnforcedByPolicy = defineLink({
  apiName: "actorEnforcedByPolicy",
  one: {
    object: objCoordinationActor,
    metadata: {
      apiName: "enforcedPolicies",
      displayName: "enforcedPolicies",
      pluralDisplayName: "enforcedPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "enforcingActors",
      displayName: "enforcingActors",
      pluralDisplayName: "enforcingActors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyCoversAudit = defineLink({
  apiName: "policyCoversAudit",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "coveredAudits",
      displayName: "coveredAudits",
      pluralDisplayName: "coveredAudits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyAuditEntry,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorMonitorsCrew = defineLink({
  apiName: "actorMonitorsCrew",
  one: {
    object: objCoordinationActor,
    metadata: {
      apiName: "monitoredCrews",
      displayName: "monitoredCrews",
      pluralDisplayName: "monitoredCrews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssemblyCrew,
    metadata: {
      apiName: "monitoringActor",
      displayName: "monitoringActor",
      pluralDisplayName: "monitoringActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDispatchAssemblyTask = defineCreateObjectAction({
  objectType: objAssemblyTask,
  apiName: "dispatch-assembly-task",
  displayName: "Dispatch Assembly Task",
  description: "Assign a new assembly task to a crew and set its estimated duration and hazard level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskCode: reqStr(),
    estimatedDurationMinutes: reqInt(),
    hazardLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteAssemblyTask = defineCreateObjectAction({
  objectType: objAssemblyTask,
  apiName: "complete-assembly-task",
  displayName: "Complete Assembly Task",
  description: "Mark an assembly task as completed and record the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskCode: reqStr(),
    estimatedDurationMinutes: reqInt(),
    hazardLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterLogisticsShipment = defineCreateObjectAction({
  objectType: objLogisticsShipment,
  apiName: "register-logistics-shipment",
  displayName: "Register Logistics Shipment",
  description: "Create a new supply-coordination shipment record with origin, destination, and weight details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackingNumber: reqStr(),
    originFacility: reqStr(),
    destinationLine: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "enforce-governor-policy",
  displayName: "Enforce Governor Policy",
  description: "Activate or deactivate a governance policy and set its enforcement level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    policyCategory: reqStr(),
    enforcementLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSafetyAudit = defineCreateObjectAction({
  objectType: objSafetyAuditEntry,
  apiName: "record-safety-audit",
  displayName: "Record Safety Audit",
  description: "Log a new safety audit entry with findings, risk score, and follow-up status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditType: reqStr(),
    findingsSummary: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRestartCoordinationActor = defineCreateObjectAction({
  objectType: objCoordinationActor,
  apiName: "restart-coordination-actor",
  displayName: "Restart Coordination Actor",
  description: "Reset the actor's state graph node and uptime counter, triggering a health recheck.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    stateGraphNode: reqStr(),
    uptimeSeconds: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
