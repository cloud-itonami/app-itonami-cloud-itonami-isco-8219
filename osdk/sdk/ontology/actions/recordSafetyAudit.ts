import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSafetyAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditedAt: {
      displayName: 'AuditedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    auditType: {
      displayName: 'AuditType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    findingsSummary: {
      displayName: 'FindingsSummary';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresFollowUp: {
      displayName: 'RequiresFollowUp';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Log a new safety audit entry with findings, risk score, and follow-up status.
   */
  export interface Params {
    readonly auditedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly auditType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingsSummary: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requiresFollowUp?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly riskScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a new safety audit entry with findings, risk score, and follow-up status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSafetyAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSafetyAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a new safety audit entry with findings, risk score, and follow-up status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [auditedAt]
 * @param {ActionParam.PrimitiveType<"string">} auditType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} findingsSummary
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresFollowUp]
 * @param {ActionParam.PrimitiveType<"double">} riskScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordSafetyAudit extends ActionDefinition<recordSafetyAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSafetyAudit';
    description: 'Log a new safety audit entry with findings, risk score, and follow-up status.';
    displayName: 'Record Safety Audit';
    modifiedEntities: {
      SafetyAuditEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSafetyAudit.ParamsDefinition;
    rid: 'ri.action.record-safety-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-safety-audit';

    signatures: recordSafetyAudit.Signatures;
  };
  apiName: 'recordSafetyAudit';
  type: 'action';
  unsanitizedApiName: 'record-safety-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSafetyAudit: recordSafetyAudit = {
  apiName: 'recordSafetyAudit',
  type: 'action',
  unsanitizedApiName: 'record-safety-audit',
  osdkMetadata: $osdkMetadata,
};
