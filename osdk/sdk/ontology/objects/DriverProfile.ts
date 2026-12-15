import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DrivingTrip } from './DrivingTrip.js';
import type { DutyHoursRecord } from './DutyHoursRecord.js';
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

export namespace DriverProfile {
  export type PropertyKeys =
    | 'createdAt'
    | 'displayName'
    | 'driverId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'iscoCode'
    | 'registeredAt'
    | 'telemetryLinked'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly dutyHoursRecords: DutyHoursRecord.ObjectSet;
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
     *   display name: 'DisplayName'
     */
    readonly displayName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DriverId'
     */
    readonly driverId: $PropType['string'];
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
     *   display name: 'IscoCode'
     */
    readonly iscoCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegisteredAt'
     */
    readonly registeredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TelemetryLinked'
     */
    readonly telemetryLinked: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DriverProfile, DriverProfile.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DriverProfile.Props = keyof DriverProfile.Props,
  > = $Osdk.Instance<DriverProfile, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DriverProfile.Props = keyof DriverProfile.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DriverProfile extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DriverProfile';
  primaryKeyApiName: 'driverId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DriverProfile.ObjectSet;
    props: DriverProfile.Props;
    linksType: DriverProfile.Links;
    strictProps: DriverProfile.StrictProps;
    requiredProps: 'driverId';
    apiName: 'DriverProfile';
    description: 'Identity and registration record for a driver operating under ISCO-08 8322, including telemetry-linked identity and assigned vehicle.';
    displayName: 'Driver Profile';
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
      dutyHoursRecords: $ObjectMetadata.Link<DutyHoursRecord, true>;
      trips: $ObjectMetadata.Link<DrivingTrip, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'driverId';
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
       *   display name: 'DisplayName'
       */
      displayName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DriverId'
       */
      driverId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IscoCode'
       */
      iscoCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegisteredAt'
       */
      registeredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TelemetryLinked'
       */
      telemetryLinked: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.DriverProfile';
    status: 'ACTIVE';
    titleProperty: 'driverId';
    type: 'object';
    visibility: undefined;
  };
}

export const DriverProfile = {
  type: 'object',
  apiName: 'DriverProfile',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'driverId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DriverProfile',
  },
} satisfies DriverProfile & { internalDoNotUseMetadata: { rid: string } } as DriverProfile;
