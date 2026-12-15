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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-5311 under ADR-2608130100 and ADR-0093.",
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

export const objCaregiverActor = defineObject({
  apiName: "CaregiverActor",
  displayName: "Caregiver Actor",
  pluralDisplayName: "Caregiver Actors",
  description: "A supervising adult who proposes actions and maintains direct oversight of children under their care.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    displayName: str(),
    licenseNumber: str(),
    isActive: bool(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActivityAssistRobot = defineObject({
  apiName: "ActivityAssistRobot",
  displayName: "Activity Assist Robot",
  pluralDisplayName: "Activity Assist Robots",
  description: "A physical robotics unit that performs supply setup, activity timing, and area monitoring alongside — never instead of — a supervising adult.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotId: str(),
    modelCode: str(),
    batteryLevel: dbl(),
    isOperational: bool(),
    lastMaintenanceAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCareSession = defineObject({
  apiName: "CareSession",
  displayName: "Care Session",
  pluralDisplayName: "Care Sessions",
  description: "A bounded time window during which a caregiver and robot jointly supervise children in a designated care area.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionId: str(),
    startedAt: ts(),
    endedAt: ts(),
    childCount: int(),
    isGovernorApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyItem = defineObject({
  apiName: "SupplyItem",
  displayName: "Supply Item",
  pluralDisplayName: "Supply Items",
  description: "A physical item tracked through the robot-assisted supply setup workflow for care activities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemId: str(),
    itemName: str(),
    quantity: int(),
    isConsumable: bool(),
    lastRestockedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyRecord = defineObject({
  apiName: "SafetyRecord",
  displayName: "Safety Record",
  pluralDisplayName: "Safety Records",
  description: "An immutable audit entry capturing a safety-relevant event, inspection, or incident within the care practice.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordId: str(),
    eventDescription: str(),
    severityLevel: int(),
    isResolved: bool(),
    loggedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCareArea = defineObject({
  apiName: "CareArea",
  displayName: "Care Area",
  pluralDisplayName: "Care Areas",
  description: "A designated physical space monitored by the activity-assist robot for child safety and activity compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    areaId: str(),
    areaName: str(),
    maxOccupancy: int(),
    isMonitored: bool(),
    lastInspectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSupervisesSession = defineLink({
  apiName: "supervisesSession",
  one: {
    object: objCaregiverActor,
    metadata: {
      apiName: "supervisedSessions",
      displayName: "supervisedSessions",
      pluralDisplayName: "supervisedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareSession,
    metadata: {
      apiName: "supervisingCaregiver",
      displayName: "supervisingCaregiver",
      pluralDisplayName: "supervisingCaregiver",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatesInArea = defineLink({
  apiName: "operatesInArea",
  one: {
    object: objActivityAssistRobot,
    metadata: {
      apiName: "monitoredAreas",
      displayName: "monitoredAreas",
      pluralDisplayName: "monitoredAreas",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareArea,
    metadata: {
      apiName: "operatingArea",
      displayName: "operatingArea",
      pluralDisplayName: "operatingArea",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConsumesSupply = defineLink({
  apiName: "consumesSupply",
  one: {
    object: objCareSession,
    metadata: {
      apiName: "consumedItems",
      displayName: "consumedItems",
      pluralDisplayName: "consumedItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyItem,
    metadata: {
      apiName: "consumingSession",
      displayName: "consumingSession",
      pluralDisplayName: "consumingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLogsSafetyEvent = defineLink({
  apiName: "logsSafetyEvent",
  one: {
    object: objCareSession,
    metadata: {
      apiName: "safetyRecords",
      displayName: "safetyRecords",
      pluralDisplayName: "safetyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyRecord,
    metadata: {
      apiName: "loggedSession",
      displayName: "loggedSession",
      pluralDisplayName: "loggedSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssignedToArea = defineLink({
  apiName: "assignedToArea",
  one: {
    object: objCaregiverActor,
    metadata: {
      apiName: "assignedAreas",
      displayName: "assignedAreas",
      pluralDisplayName: "assignedAreas",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareArea,
    metadata: {
      apiName: "assignedCaregiver",
      displayName: "assignedCaregiver",
      pluralDisplayName: "assignedCaregiver",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveCareSession = defineCreateObjectAction({
  objectType: objCareSession,
  apiName: "approve-care-session",
  displayName: "Approve Care Session",
  description: "Child Care Governor gates and approves a proposed care session before it may begin.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionId: reqStr(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRestockSupplyItem = defineCreateObjectAction({
  objectType: objSupplyItem,
  apiName: "restock-supply-item",
  displayName: "Restock Supply Item",
  description: "Robot-assisted or manual replenishment of a supply item's stock quantity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemId: reqStr(),
    itemName: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSafetyEvent = defineCreateObjectAction({
  objectType: objSafetyRecord,
  apiName: "log-safety-event",
  displayName: "Log Safety Event",
  description: "Record a safety-relevant observation or incident during a care session.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordId: reqStr(),
    eventDescription: reqStr(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateCaregiverActor = defineCreateObjectAction({
  objectType: objCaregiverActor,
  apiName: "deactivate-caregiver-actor",
  displayName: "Deactivate Caregiver Actor",
  description: "Mark a caregiver as inactive, preventing them from proposing new actions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorId: reqStr(),
    displayName: reqStr(),
    licenseNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunRobotPrecheck = defineCreateObjectAction({
  objectType: objActivityAssistRobot,
  apiName: "run-robot-precheck",
  displayName: "Run Robot Pre-Operation Check",
  description: "Execute automated safety and operational checks before the robot begins assisting.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotId: reqStr(),
    modelCode: reqStr(),
    batteryLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
