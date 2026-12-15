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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-nic under ADR-2608130100 and ADR-0093.",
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

export const objProcurementRegime = defineObject({
  apiName: "ProcurementRegime",
  displayName: "Procurement Regime",
  pluralDisplayName: "Procurement Regimes",
  description: "A governing procurement law or regime (e.g., Ley No. 1238) that establishes the legal framework for public-sector contracting in Nicaragua.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regimeCode: str(),
    regimeName: str(),
    effectiveDate: ts(),
    repealedPredecessorCode: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementEntity = defineObject({
  apiName: "ProcurementEntity",
  displayName: "Procurement Entity",
  pluralDisplayName: "Procurement Entitys",
  description: "A government body or institution authorized to conduct public-sector procurement under the governing regime.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entityName: str(),
    parentMinistry: str(),
    iso3166Code: str(),
    registrationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBusinessRegistration = defineObject({
  apiName: "BusinessRegistration",
  displayName: "Business Registration",
  pluralDisplayName: "Business Registrations",
  description: "A commercial entity's registration record in the Registro Público Mercantil (SINARE) under Ley No. 698/Ley No. 1035.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rucNumber: str(),
    sinareRegistrationNumber: str(),
    legalForm: str(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxRegistration = defineObject({
  apiName: "TaxRegistration",
  displayName: "Tax Registration",
  pluralDisplayName: "Tax Registrations",
  description: "A taxpayer's registration record under the Código Tributario (Ley No. 562) with the Dirección General de Rentas.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rucNumber: str(),
    taxpayerName: str(),
    taxCategory: str(),
    registrationDate: ts(),
    complianceStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A defined phase in the market-entry compliance workflow for a business entity seeking to participate in public-sector procurement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseCode: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isMandatory: bool(),
    estimatedDurationDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceActor = defineObject({
  apiName: "ComplianceActor",
  displayName: "Compliance Actor",
  pluralDisplayName: "Compliance Actors",
  description: "An actor (individual or organization) involved in the market-entry compliance process, such as a procurement officer, auditor, or business representative.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    actorRole: str(),
    affiliatedEntityId: str(),
    delegationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernsProcurementEntity = defineLink({
  apiName: "governsProcurementEntity",
  one: {
    object: objProcurementRegime,
    metadata: {
      apiName: "governedEntities",
      displayName: "governedEntities",
      pluralDisplayName: "governedEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementEntity,
    metadata: {
      apiName: "governingRegime",
      displayName: "governingRegime",
      pluralDisplayName: "governingRegime",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHoldsBusinessRegistration = defineLink({
  apiName: "holdsBusinessRegistration",
  one: {
    object: objProcurementEntity,
    metadata: {
      apiName: "businessRegistrations",
      displayName: "businessRegistrations",
      pluralDisplayName: "businessRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBusinessRegistration,
    metadata: {
      apiName: "holdingEntity",
      displayName: "holdingEntity",
      pluralDisplayName: "holdingEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasTaxRegistration = defineLink({
  apiName: "hasTaxRegistration",
  one: {
    object: objBusinessRegistration,
    metadata: {
      apiName: "taxRegistrations",
      displayName: "taxRegistrations",
      pluralDisplayName: "taxRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxRegistration,
    metadata: {
      apiName: "registeredBusiness",
      displayName: "registeredBusiness",
      pluralDisplayName: "registeredBusiness",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDefinesPhase = defineLink({
  apiName: "definesPhase",
  one: {
    object: objProcurementRegime,
    metadata: {
      apiName: "definedPhases",
      displayName: "definedPhases",
      pluralDisplayName: "definedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "definingRegime",
      displayName: "definingRegime",
      pluralDisplayName: "definingRegime",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssignedToActor = defineLink({
  apiName: "assignedToActor",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "assignedActors",
      displayName: "assignedActors",
      pluralDisplayName: "assignedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceActor,
    metadata: {
      apiName: "assignedPhase",
      displayName: "assignedPhase",
      pluralDisplayName: "assignedPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterBusinessEntity = defineCreateObjectAction({
  objectType: objBusinessRegistration,
  apiName: "register-business-entity",
  displayName: "Register Business Entity",
  description: "Create a new business registration record in SINARE for a commercial entity seeking market-entry compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rucNumber: reqStr(),
    sinareRegistrationNumber: reqStr(),
    legalForm: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateTaxCompliance = defineCreateObjectAction({
  objectType: objTaxRegistration,
  apiName: "validate-tax-compliance",
  displayName: "Validate Tax Compliance",
  description: "Check and update the compliance status of a taxpayer registration against current DGR requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rucNumber: reqStr(),
    taxpayerName: reqStr(),
    taxCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateProcurementPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "activate-procurement-phase",
  displayName: "Activate Procurement Phase",
  description: "Transition a market-entry phase record to active status for an entity progressing through the procurement workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseCode: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDelegateActorAuthority = defineCreateObjectAction({
  objectType: objComplianceActor,
  apiName: "delegate-actor-authority",
  displayName: "Delegate Actor Authority",
  description: "Assign or delegate procurement authority to a compliance actor linked to a specific entity or phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    actorRole: reqStr(),
    affiliatedEntityId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRetireProcurementRegime = defineCreateObjectAction({
  objectType: objProcurementRegime,
  apiName: "retire-procurement-regime",
  displayName: "Retire Procurement Regime",
  description: "Mark a procurement regime as inactive when it has been repealed or superseded by a newer law.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regimeCode: reqStr(),
    regimeName: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
