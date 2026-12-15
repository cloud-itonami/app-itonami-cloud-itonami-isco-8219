import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace restartCoordinationActor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorName: {
      displayName: 'ActorName';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isHealthy: {
      displayName: 'IsHealthy';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastHeartbeat: {
      displayName: 'LastHeartbeat';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    stateGraphNode: {
      displayName: 'StateGraphNode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    uptimeSeconds: {
      displayName: 'UptimeSeconds';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Reset the actor's state graph node and uptime counter, triggering a health recheck.
   */
  export interface Params {
    readonly actorName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHealthy?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastHeartbeat?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly stateGraphNode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly uptimeSeconds: ActionParam.PrimitiveType<'integer'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reset the actor's state graph node and uptime counter, triggering a health recheck.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: restartCoordinationActor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<restartCoordinationActor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reset the actor's state graph node and uptime counter, triggering a health recheck.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHealthy]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHeartbeat]
 * @param {ActionParam.PrimitiveType<"string">} stateGraphNode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} uptimeSeconds
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface restartCoordinationActor extends ActionDefinition<restartCoordinationActor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'restartCoordinationActor';
    description: "Reset the actor's state graph node and uptime counter, triggering a health recheck.";
    displayName: 'Restart Coordination Actor';
    modifiedEntities: {
      CoordinationActor: {
        created: true;
        modified: false;
      };
    };
    parameters: restartCoordinationActor.ParamsDefinition;
    rid: 'ri.action.restart-coordination-actor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'restart-coordination-actor';

    signatures: restartCoordinationActor.Signatures;
  };
  apiName: 'restartCoordinationActor';
  type: 'action';
  unsanitizedApiName: 'restart-coordination-actor';
  osdkMetadata: typeof $osdkMetadata;
}

export const restartCoordinationActor: restartCoordinationActor = {
  apiName: 'restartCoordinationActor',
  type: 'action',
  unsanitizedApiName: 'restart-coordination-actor',
  osdkMetadata: $osdkMetadata,
};
