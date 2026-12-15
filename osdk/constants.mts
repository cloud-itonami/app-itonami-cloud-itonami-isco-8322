export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8322" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-832-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.carvandrivinggovernor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8322" as const;
export const ONTOLOGY_DISPLAY_NAME = "Car & Van Driving Governor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governance ontology for ISCO-08 8322 (Car, Taxi and Van Drivers) covering trip lifecycle, duty-hour compliance, vehicle inspection validity, and human-approval escalation within a langgraph StateGraph" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/car-van-driving-governor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DrivingTrip": "tripId",
  "DutyHoursRecord": "dutyRecordId",
  "VehicleInspection": "inspectionId",
  "DriverProfile": "driverId",
  "VehicleTelemetry": "telemetryId",
  "ApprovalEscalation": "escalationId"
} as const;
export const ACTION_BINDINGS = {
  "intake-driving-trip": {
    "objectType": "DrivingTrip",
    "primaryKey": "tripId"
  },
  "approve-duty-hours-exception": {
    "objectType": "DutyHoursRecord",
    "primaryKey": "dutyRecordId"
  },
  "approve-high-risk-trip": {
    "objectType": "DrivingTrip",
    "primaryKey": "tripId"
  },
  "record-vehicle-inspection": {
    "objectType": "VehicleInspection",
    "primaryKey": "inspectionId"
  },
  "register-driver-profile": {
    "objectType": "DriverProfile",
    "primaryKey": "driverId"
  },
  "commit-approved-trip": {
    "objectType": "DrivingTrip",
    "primaryKey": "tripId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
