import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveDutyHoursException {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dailyCeilingHours: {
      displayName: 'DailyCeilingHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    driverId: {
      displayName: 'DriverId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dutyRecordId: {
      displayName: 'DutyRecordId';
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
    exceptionApproved: {
      displayName: 'ExceptionApproved';
      multiplicity: false;
      nullable: true;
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
    hoursWorkedToday: {
      displayName: 'HoursWorkedToday';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Flags a duty-hours exception for mandatory human sign-off regardless of confidence score, per the repo's hard invariant.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dailyCeilingHours: ActionParam.PrimitiveType<'double'>;

    readonly driverId: ActionParam.PrimitiveType<'string'>;

    readonly dutyRecordId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly exceptionApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hoursWorkedToday: ActionParam.PrimitiveType<'double'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a duty-hours exception for mandatory human sign-off regardless of confidence score, per the repo's hard invariant.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveDutyHoursException.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveDutyHoursException.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags a duty-hours exception for mandatory human sign-off regardless of confidence score, per the repo's hard invariant.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} dailyCeilingHours
 * @param {ActionParam.PrimitiveType<"string">} driverId
 * @param {ActionParam.PrimitiveType<"string">} dutyRecordId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [exceptionApproved]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} hoursWorkedToday
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveDutyHoursException extends ActionDefinition<approveDutyHoursException.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveDutyHoursException';
    description: "Flags a duty-hours exception for mandatory human sign-off regardless of confidence score, per the repo's hard invariant.";
    displayName: 'Approve Duty-Hours Exception';
    modifiedEntities: {
      DutyHoursRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: approveDutyHoursException.ParamsDefinition;
    rid: 'ri.action.approve-duty-hours-exception';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-duty-hours-exception';

    signatures: approveDutyHoursException.Signatures;
  };
  apiName: 'approveDutyHoursException';
  type: 'action';
  unsanitizedApiName: 'approve-duty-hours-exception';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveDutyHoursException: approveDutyHoursException = {
  apiName: 'approveDutyHoursException',
  type: 'action',
  unsanitizedApiName: 'approve-duty-hours-exception',
  osdkMetadata: $osdkMetadata,
};
