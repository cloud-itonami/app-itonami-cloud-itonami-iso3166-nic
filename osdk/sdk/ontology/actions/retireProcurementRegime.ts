import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace retireProcurementRegime {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    regimeCode: {
      displayName: 'RegimeCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regimeName: {
      displayName: 'RegimeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repealedPredecessorCode: {
      displayName: 'RepealedPredecessorCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Mark a procurement regime as inactive when it has been repealed or superseded by a newer law.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly regimeCode: ActionParam.PrimitiveType<'string'>;

    readonly regimeName: ActionParam.PrimitiveType<'string'>;

    readonly repealedPredecessorCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a procurement regime as inactive when it has been repealed or superseded by a newer law.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: retireProcurementRegime.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<retireProcurementRegime.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a procurement regime as inactive when it has been repealed or superseded by a newer law.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} regimeCode
 * @param {ActionParam.PrimitiveType<"string">} regimeName
 * @param {ActionParam.PrimitiveType<"string">} [repealedPredecessorCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface retireProcurementRegime extends ActionDefinition<retireProcurementRegime.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'retireProcurementRegime';
    description: 'Mark a procurement regime as inactive when it has been repealed or superseded by a newer law.';
    displayName: 'Retire Procurement Regime';
    modifiedEntities: {
      ProcurementRegime: {
        created: true;
        modified: false;
      };
    };
    parameters: retireProcurementRegime.ParamsDefinition;
    rid: 'ri.action.retire-procurement-regime';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'retire-procurement-regime';

    signatures: retireProcurementRegime.Signatures;
  };
  apiName: 'retireProcurementRegime';
  type: 'action';
  unsanitizedApiName: 'retire-procurement-regime';
  osdkMetadata: typeof $osdkMetadata;
}

export const retireProcurementRegime: retireProcurementRegime = {
  apiName: 'retireProcurementRegime',
  type: 'action',
  unsanitizedApiName: 'retire-procurement-regime',
  osdkMetadata: $osdkMetadata,
};
