import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { VehicleInspection } from './VehicleInspection.js';
import type { DrivingTrip } from './DrivingTrip.js';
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

export namespace VehicleTelemetry {
  export type PropertyKeys =
    | 'createdAt'
    | 'currentSpeedKmh'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastPing'
    | 'odometerKm'
    | 'telemetryId'
    | 'updatedAt'
    | 'validationDigest'
    | 'vehicleId';

  export interface Links {
    readonly inspections: VehicleInspection.ObjectSet;
    readonly trips: DrivingTrip.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentSpeedKmh'
     */
    readonly currentSpeedKmh: $PropType['double'] | undefined;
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
     *   display name: 'LastPing'
     */
    readonly lastPing: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OdometerKm'
     */
    readonly odometerKm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TelemetryId'
     */
    readonly telemetryId: $PropType['string'];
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
    /**
     *   property status: active
     *
     *   display name: 'VehicleId'
     */
    readonly vehicleId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VehicleTelemetry, VehicleTelemetry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VehicleTelemetry.Props = keyof VehicleTelemetry.Props,
  > = $Osdk.Instance<VehicleTelemetry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VehicleTelemetry.Props = keyof VehicleTelemetry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VehicleTelemetry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VehicleTelemetry';
  primaryKeyApiName: 'telemetryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VehicleTelemetry.ObjectSet;
    props: VehicleTelemetry.Props;
    linksType: VehicleTelemetry.Links;
    strictProps: VehicleTelemetry.StrictProps;
    requiredProps: 'telemetryId';
    apiName: 'VehicleTelemetry';
    description: 'Telemetry data stream from the vehicle-telemetry robot that the governor gates but never dispatches hardware through.';
    displayName: 'Vehicle Telemetry';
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
      inspections: $ObjectMetadata.Link<VehicleInspection, true>;
      trips: $ObjectMetadata.Link<DrivingTrip, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'telemetryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentSpeedKmh'
       */
      currentSpeedKmh: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'LastPing'
       */
      lastPing: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OdometerKm'
       */
      odometerKm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TelemetryId'
       */
      telemetryId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VehicleId'
       */
      vehicleId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.VehicleTelemetry';
    status: 'ACTIVE';
    titleProperty: 'telemetryId';
    type: 'object';
    visibility: undefined;
  };
}

export const VehicleTelemetry = {
  type: 'object',
  apiName: 'VehicleTelemetry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'telemetryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VehicleTelemetry',
  },
} satisfies VehicleTelemetry & { internalDoNotUseMetadata: { rid: string } } as VehicleTelemetry;
