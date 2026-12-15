import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DriverProfile } from './DriverProfile.js';
import type { ApprovalEscalation } from './ApprovalEscalation.js';
import type { VehicleTelemetry } from './VehicleTelemetry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DrivingTrip {
  export type PropertyKeys =
    | 'approvalState'
    | 'createdAt'
    | 'destinationLocation'
    | 'driverId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'originLocation'
    | 'plannedDurationMinutes'
    | 'riskLevel'
    | 'telemetryId'
    | 'tripId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly driver: $SingleLinkAccessor<DriverProfile>;
    readonly escalations: ApprovalEscalation.ObjectSet;
    readonly telemetrySource: $SingleLinkAccessor<VehicleTelemetry>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApprovalState'
     */
    readonly approvalState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationLocation'
     */
    readonly destinationLocation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DriverId'
     */
    readonly driverId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OriginLocation'
     */
    readonly originLocation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlannedDurationMinutes'
     */
    readonly plannedDurationMinutes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiskLevel'
     */
    readonly riskLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TelemetryId'
     */
    readonly telemetryId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TripId'
     */
    readonly tripId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DrivingTrip, DrivingTrip.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DrivingTrip.Props = keyof DrivingTrip.Props,
  > = $Osdk.Instance<DrivingTrip, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DrivingTrip.Props = keyof DrivingTrip.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DrivingTrip extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DrivingTrip';
  primaryKeyApiName: 'tripId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DrivingTrip.ObjectSet;
    props: DrivingTrip.Props;
    linksType: DrivingTrip.Links;
    strictProps: DrivingTrip.StrictProps;
    requiredProps: 'tripId';
    apiName: 'DrivingTrip';
    description: 'A single trip record managed through the intake-advise-govern-decide-commit/hold pipeline, carrying duration, risk classification, and approval state.';
    displayName: 'Driving Trip';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      driver: $ObjectMetadata.Link<DriverProfile, false>;
      escalations: $ObjectMetadata.Link<ApprovalEscalation, true>;
      telemetrySource: $ObjectMetadata.Link<VehicleTelemetry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tripId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApprovalState'
       */
      approvalState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationLocation'
       */
      destinationLocation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DriverId'
       */
      driverId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OriginLocation'
       */
      originLocation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlannedDurationMinutes'
       */
      plannedDurationMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiskLevel'
       */
      riskLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TelemetryId'
       */
      telemetryId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TripId'
       */
      tripId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DrivingTrip';
    status: 'ACTIVE';
    titleProperty: 'tripId';
    type: 'object';
    visibility: undefined;
  };
}

export const DrivingTrip = {
  type: 'object',
  apiName: 'DrivingTrip',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tripId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DrivingTrip',
  },
} satisfies DrivingTrip & { internalDoNotUseMetadata: { rid: string } } as DrivingTrip;
