import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DriverProfile } from './DriverProfile.js';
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

export namespace DutyHoursRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'dailyCeilingHours'
    | 'driverId'
    | 'dutyRecordId'
    | 'egressPermitted'
    | 'exceptionApproved'
    | 'executionMode'
    | 'governanceStatus'
    | 'hoursWorkedToday'
    | 'lastUpdated'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly driver: $SingleLinkAccessor<DriverProfile>;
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
     *   display name: 'DailyCeilingHours'
     */
    readonly dailyCeilingHours: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DriverId'
     */
    readonly driverId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DutyRecordId'
     */
    readonly dutyRecordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExceptionApproved'
     */
    readonly exceptionApproved: $PropType['boolean'] | undefined;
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
     *   display name: 'HoursWorkedToday'
     */
    readonly hoursWorkedToday: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DutyHoursRecord, DutyHoursRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DutyHoursRecord.Props = keyof DutyHoursRecord.Props,
  > = $Osdk.Instance<DutyHoursRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DutyHoursRecord.Props = keyof DutyHoursRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DutyHoursRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DutyHoursRecord';
  primaryKeyApiName: 'dutyRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DutyHoursRecord.ObjectSet;
    props: DutyHoursRecord.Props;
    linksType: DutyHoursRecord.Links;
    strictProps: DutyHoursRecord.StrictProps;
    requiredProps: 'dutyRecordId';
    apiName: 'DutyHoursRecord';
    description: 'Tracks cumulative hours worked by a driver against the registered daily duty-hours ceiling.';
    displayName: 'Duty Hours Record';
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
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'dutyRecordId';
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
       *   display name: 'DailyCeilingHours'
       */
      dailyCeilingHours: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DriverId'
       */
      driverId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DutyRecordId'
       */
      dutyRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExceptionApproved'
       */
      exceptionApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'HoursWorkedToday'
       */
      hoursWorkedToday: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.DutyHoursRecord';
    status: 'ACTIVE';
    titleProperty: 'dutyRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const DutyHoursRecord = {
  type: 'object',
  apiName: 'DutyHoursRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'dutyRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DutyHoursRecord',
  },
} satisfies DutyHoursRecord & { internalDoNotUseMetadata: { rid: string } } as DutyHoursRecord;
