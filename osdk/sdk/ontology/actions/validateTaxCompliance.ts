import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateTaxCompliance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceStatus: {
      displayName: 'ComplianceStatus';
      multiplicity: false;
      nullable: true;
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
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    rucNumber: {
      displayName: 'RucNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxCategory: {
      displayName: 'TaxCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxpayerName: {
      displayName: 'TaxpayerName';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Check and update the compliance status of a taxpayer registration against current DGR requirements.
   */
  export interface Params {
    readonly complianceStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly rucNumber: ActionParam.PrimitiveType<'string'>;

    readonly taxCategory: ActionParam.PrimitiveType<'string'>;

    readonly taxpayerName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Check and update the compliance status of a taxpayer registration against current DGR requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateTaxCompliance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateTaxCompliance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Check and update the compliance status of a taxpayer registration against current DGR requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [complianceStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"string">} rucNumber
 * @param {ActionParam.PrimitiveType<"string">} taxCategory
 * @param {ActionParam.PrimitiveType<"string">} taxpayerName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateTaxCompliance extends ActionDefinition<validateTaxCompliance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateTaxCompliance';
    description: 'Check and update the compliance status of a taxpayer registration against current DGR requirements.';
    displayName: 'Validate Tax Compliance';
    modifiedEntities: {
      TaxRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: validateTaxCompliance.ParamsDefinition;
    rid: 'ri.action.validate-tax-compliance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-tax-compliance';

    signatures: validateTaxCompliance.Signatures;
  };
  apiName: 'validateTaxCompliance';
  type: 'action';
  unsanitizedApiName: 'validate-tax-compliance';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateTaxCompliance: validateTaxCompliance = {
  apiName: 'validateTaxCompliance',
  type: 'action',
  unsanitizedApiName: 'validate-tax-compliance',
  osdkMetadata: $osdkMetadata,
};
