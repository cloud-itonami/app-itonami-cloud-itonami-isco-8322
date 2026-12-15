import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerDriverProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    displayName: {
      displayName: 'DisplayName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    driverId: {
      displayName: 'DriverId';
      multiplicity: false;
      nullable: false;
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
    iscoCode: {
      displayName: 'IscoCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    telemetryLinked: {
      displayName: 'TelemetryLinked';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Registers a new driver under ISCO-08 8322 with telemetry linkage and sets the daily duty-hours ceiling.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly driverId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iscoCode: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly telemetryLinked: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new driver under ISCO-08 8322 with telemetry linkage and sets the daily duty-hours ceiling.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerDriverProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerDriverProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new driver under ISCO-08 8322 with telemetry linkage and sets the daily duty-hours ceiling.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"string">} driverId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iscoCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"boolean">} telemetryLinked
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerDriverProfile extends ActionDefinition<registerDriverProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerDriverProfile';
    description: 'Registers a new driver under ISCO-08 8322 with telemetry linkage and sets the daily duty-hours ceiling.';
    displayName: 'Register Driver Profile';
    modifiedEntities: {
      DriverProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: registerDriverProfile.ParamsDefinition;
    rid: 'ri.action.register-driver-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-driver-profile';

    signatures: registerDriverProfile.Signatures;
  };
  apiName: 'registerDriverProfile';
  type: 'action';
  unsanitizedApiName: 'register-driver-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerDriverProfile: registerDriverProfile = {
  apiName: 'registerDriverProfile',
  type: 'action',
  unsanitizedApiName: 'register-driver-profile',
  osdkMetadata: $osdkMetadata,
};
