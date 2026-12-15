import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace intakeDrivingTrip {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalState: {
      displayName: 'ApprovalState';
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
    destinationLocation: {
      displayName: 'DestinationLocation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    driverId: {
      displayName: 'DriverId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    originLocation: {
      displayName: 'OriginLocation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    plannedDurationMinutes: {
      displayName: 'PlannedDurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    telemetryId: {
      displayName: 'TelemetryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tripId: {
      displayName: 'TripId';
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
   * Creates a new trip record and initiates the langgraph StateGraph pipeline (intake → advise → govern → decide → commit/hold).
   */
  export interface Params {
    readonly approvalState?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationLocation: ActionParam.PrimitiveType<'string'>;

    readonly driverId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originLocation: ActionParam.PrimitiveType<'string'>;

    readonly plannedDurationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly riskLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly telemetryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tripId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new trip record and initiates the langgraph StateGraph pipeline (intake → advise → govern → decide → commit/hold).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: intakeDrivingTrip.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<intakeDrivingTrip.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new trip record and initiates the langgraph StateGraph pipeline (intake → advise → govern → decide → commit/hold).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [approvalState]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationLocation
 * @param {ActionParam.PrimitiveType<"string">} [driverId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} originLocation
 * @param {ActionParam.PrimitiveType<"integer">} plannedDurationMinutes
 * @param {ActionParam.PrimitiveType<"string">} [riskLevel]
 * @param {ActionParam.PrimitiveType<"string">} [telemetryId]
 * @param {ActionParam.PrimitiveType<"string">} tripId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface intakeDrivingTrip extends ActionDefinition<intakeDrivingTrip.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'intakeDrivingTrip';
    description: 'Creates a new trip record and initiates the langgraph StateGraph pipeline (intake → advise → govern → decide → commit/hold).';
    displayName: 'Intake Driving Trip';
    modifiedEntities: {
      DrivingTrip: {
        created: true;
        modified: false;
      };
    };
    parameters: intakeDrivingTrip.ParamsDefinition;
    rid: 'ri.action.intake-driving-trip';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'intake-driving-trip';

    signatures: intakeDrivingTrip.Signatures;
  };
  apiName: 'intakeDrivingTrip';
  type: 'action';
  unsanitizedApiName: 'intake-driving-trip';
  osdkMetadata: typeof $osdkMetadata;
}

export const intakeDrivingTrip: intakeDrivingTrip = {
  apiName: 'intakeDrivingTrip',
  type: 'action',
  unsanitizedApiName: 'intake-driving-trip',
  osdkMetadata: $osdkMetadata,
};
