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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8322 under ADR-2608130100 and ADR-0093.",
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

export const objDrivingTrip = defineObject({
  apiName: "DrivingTrip",
  displayName: "Driving Trip",
  pluralDisplayName: "Driving Trips",
  description: "A single trip record managed through the intake-advise-govern-decide-commit/hold pipeline, carrying duration, risk classification, and approval state.",
  primaryKeyPropertyApiName: "tripId",
  titlePropertyApiName: "tripId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tripId: str(),
    originLocation: str(),
    destinationLocation: str(),
    plannedDurationMinutes: int(),
    riskLevel: str(),
    approvalState: str(),
    driverId: str(),
    telemetryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDutyHoursRecord = defineObject({
  apiName: "DutyHoursRecord",
  displayName: "Duty Hours Record",
  pluralDisplayName: "Duty Hours Records",
  description: "Tracks cumulative hours worked by a driver against the registered daily duty-hours ceiling.",
  primaryKeyPropertyApiName: "dutyRecordId",
  titlePropertyApiName: "dutyRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dutyRecordId: str(),
    driverId: str(),
    hoursWorkedToday: dbl(),
    dailyCeilingHours: dbl(),
    exceptionApproved: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVehicleInspection = defineObject({
  apiName: "VehicleInspection",
  displayName: "Vehicle Inspection",
  pluralDisplayName: "Vehicle Inspections",
  description: "A vehicle inspection record tracking the date of last inspection and the validity window for roadworthiness.",
  primaryKeyPropertyApiName: "inspectionId",
  titlePropertyApiName: "inspectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    inspectionId: str(),
    vehicleId: str(),
    inspectionDate: ts(),
    validityWindowDays: int(),
    passed: bool(),
    notes: str(),
    telemetryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDriverProfile = defineObject({
  apiName: "DriverProfile",
  displayName: "Driver Profile",
  pluralDisplayName: "Driver Profiles",
  description: "Identity and registration record for a driver operating under ISCO-08 8322, including telemetry-linked identity and assigned vehicle.",
  primaryKeyPropertyApiName: "driverId",
  titlePropertyApiName: "driverId",
  implementsInterfaces: interfaceMapping,
  properties: {
    driverId: str(),
    displayName: str(),
    iscoCode: str(),
    telemetryLinked: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVehicleTelemetry = defineObject({
  apiName: "VehicleTelemetry",
  displayName: "Vehicle Telemetry",
  pluralDisplayName: "Vehicle Telemetrys",
  description: "Telemetry data stream from the vehicle-telemetry robot that the governor gates but never dispatches hardware through.",
  primaryKeyPropertyApiName: "telemetryId",
  titlePropertyApiName: "telemetryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    telemetryId: str(),
    vehicleId: str(),
    currentSpeedKmh: dbl(),
    odometerKm: dbl(),
    lastPing: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApprovalEscalation = defineObject({
  apiName: "ApprovalEscalation",
  displayName: "Approval Escalation",
  pluralDisplayName: "Approval Escalations",
  description: "Record of a human sign-off escalation triggered by duty-hours exceptions or high-risk trip approvals.",
  primaryKeyPropertyApiName: "escalationId",
  titlePropertyApiName: "escalationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    escalationId: str(),
    triggerType: str(),
    confidenceScore: dbl(),
    humanSignOff: bool(),
    escalatedAt: ts(),
    tripId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDriverTrips = defineLink({
  apiName: "driverTrips",
  one: {
    object: objDriverProfile,
    metadata: {
      apiName: "trips",
      displayName: "trips",
      pluralDisplayName: "trips",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrivingTrip,
    metadata: {
      apiName: "driver",
      displayName: "driver",
      pluralDisplayName: "driver",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "driverId",
});

export const linkVehicleInspections = defineLink({
  apiName: "vehicleInspections",
  one: {
    object: objVehicleTelemetry,
    metadata: {
      apiName: "inspections",
      displayName: "inspections",
      pluralDisplayName: "inspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleInspection,
    metadata: {
      apiName: "telemetrySource",
      displayName: "telemetrySource",
      pluralDisplayName: "telemetrySource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "telemetryId",
});

export const linkTripApprovalEscalations = defineLink({
  apiName: "tripApprovalEscalations",
  one: {
    object: objDrivingTrip,
    metadata: {
      apiName: "escalations",
      displayName: "escalations",
      pluralDisplayName: "escalations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApprovalEscalation,
    metadata: {
      apiName: "trip",
      displayName: "trip",
      pluralDisplayName: "trip",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tripId",
});

export const linkDriverDutyHours = defineLink({
  apiName: "driverDutyHours",
  one: {
    object: objDriverProfile,
    metadata: {
      apiName: "dutyHoursRecords",
      displayName: "dutyHoursRecords",
      pluralDisplayName: "dutyHoursRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDutyHoursRecord,
    metadata: {
      apiName: "driver",
      displayName: "driver",
      pluralDisplayName: "driver",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "driverId",
});

export const linkTelemetryTrips = defineLink({
  apiName: "telemetryTrips",
  one: {
    object: objVehicleTelemetry,
    metadata: {
      apiName: "trips",
      displayName: "trips",
      pluralDisplayName: "trips",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrivingTrip,
    metadata: {
      apiName: "telemetrySource",
      displayName: "telemetrySource",
      pluralDisplayName: "telemetrySource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "telemetryId",
});

export const actionIntakeDrivingTrip = defineCreateObjectAction({
  objectType: objDrivingTrip,
  apiName: "intake-driving-trip",
  displayName: "Intake Driving Trip",
  description: "Creates a new trip record and initiates the langgraph StateGraph pipeline (intake → advise → govern → decide → commit/hold).",
  status: "active",
  parameterConfiguration: {
    tripId: reqStr(),
    originLocation: reqStr(),
    destinationLocation: reqStr(),
    plannedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveDutyHoursException = defineCreateObjectAction({
  objectType: objDutyHoursRecord,
  apiName: "approve-duty-hours-exception",
  displayName: "Approve Duty-Hours Exception",
  description: "Flags a duty-hours exception for mandatory human sign-off regardless of confidence score, per the repo's hard invariant.",
  status: "active",
  parameterConfiguration: {
    dutyRecordId: reqStr(),
    driverId: reqStr(),
    hoursWorkedToday: reqDbl(),
    dailyCeilingHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveHighRiskTrip = defineCreateObjectAction({
  objectType: objDrivingTrip,
  apiName: "approve-high-risk-trip",
  displayName: "Approve High-Risk Trip",
  description: "Escalates a high-risk trip to human sign-off regardless of confidence, enforcing the governor's non-discretionary gate.",
  status: "active",
  parameterConfiguration: {
    tripId: reqStr(),
    originLocation: reqStr(),
    destinationLocation: reqStr(),
    plannedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordVehicleInspection = defineCreateObjectAction({
  objectType: objVehicleInspection,
  apiName: "record-vehicle-inspection",
  displayName: "Record Vehicle Inspection",
  description: "Logs a new vehicle inspection result and resets the validity-window counter for the associated vehicle.",
  status: "active",
  parameterConfiguration: {
    inspectionId: reqStr(),
    vehicleId: reqStr(),
    inspectionDate: reqTs(),
    validityWindowDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterDriverProfile = defineCreateObjectAction({
  objectType: objDriverProfile,
  apiName: "register-driver-profile",
  displayName: "Register Driver Profile",
  description: "Registers a new driver under ISCO-08 8322 with telemetry linkage and sets the daily duty-hours ceiling.",
  status: "active",
  parameterConfiguration: {
    driverId: reqStr(),
    displayName: reqStr(),
    iscoCode: reqStr(),
    telemetryLinked: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitApprovedTrip = defineCreateObjectAction({
  objectType: objDrivingTrip,
  apiName: "commit-approved-trip",
  displayName: "Commit Approved Trip",
  description: "Transitions a trip from the decide stage to committed state after governor approval and any required human sign-off.",
  status: "active",
  parameterConfiguration: {
    tripId: reqStr(),
    originLocation: reqStr(),
    destinationLocation: reqStr(),
    plannedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
