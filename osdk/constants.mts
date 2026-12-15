export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-nic" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.nicpublicsectormarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Nic" as const;
export const ONTOLOGY_DISPLAY_NAME = "Nicaragua Public-Sector Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Nicaragua's public-sector market-entry compliance, covering DGCE procurement under Ley No. 1238, business registration via SINARE, and tax registration via RUC." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/nic-public-sector-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementRegime": "entityId",
  "ProcurementEntity": "entityId",
  "BusinessRegistration": "entityId",
  "TaxRegistration": "entityId",
  "MarketEntryPhase": "entityId",
  "ComplianceActor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-business-entity": {
    "objectType": "BusinessRegistration",
    "primaryKey": "entityId"
  },
  "validate-tax-compliance": {
    "objectType": "TaxRegistration",
    "primaryKey": "entityId"
  },
  "activate-procurement-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  },
  "delegate-actor-authority": {
    "objectType": "ComplianceActor",
    "primaryKey": "entityId"
  },
  "retire-procurement-regime": {
    "objectType": "ProcurementRegime",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
