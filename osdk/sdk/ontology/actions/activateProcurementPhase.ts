import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateProcurementPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedDurationDays: {
      displayName: 'EstimatedDurationDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isMandatory: {
      displayName: 'IsMandatory';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phaseCode: {
      displayName: 'PhaseCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseName: {
      displayName: 'PhaseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sequenceOrder: {
      displayName: 'SequenceOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Transition a market-entry phase record to active status for an entity progressing through the procurement workflow.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDurationDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMandatory?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phaseCode: ActionParam.PrimitiveType<'string'>;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly sequenceOrder: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition a market-entry phase record to active status for an entity progressing through the procurement workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateProcurementPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateProcurementPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transition a market-entry phase record to active status for an entity progressing through the procurement workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [estimatedDurationDays]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMandatory]
 * @param {ActionParam.PrimitiveType<"string">} phaseCode
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"integer">} sequenceOrder
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateProcurementPhase extends ActionDefinition<activateProcurementPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateProcurementPhase';
    description: 'Transition a market-entry phase record to active status for an entity progressing through the procurement workflow.';
    displayName: 'Activate Procurement Phase';
    modifiedEntities: {
      MarketEntryPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: activateProcurementPhase.ParamsDefinition;
    rid: 'ri.action.activate-procurement-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-procurement-phase';

    signatures: activateProcurementPhase.Signatures;
  };
  apiName: 'activateProcurementPhase';
  type: 'action';
  unsanitizedApiName: 'activate-procurement-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateProcurementPhase: activateProcurementPhase = {
  apiName: 'activateProcurementPhase',
  type: 'action',
  unsanitizedApiName: 'activate-procurement-phase',
  osdkMetadata: $osdkMetadata,
};
