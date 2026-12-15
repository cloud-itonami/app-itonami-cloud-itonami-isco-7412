import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fulfillPartsOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    componentDescription: {
      displayName: 'ComponentDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    estimatedCost: {
      displayName: 'EstimatedCost';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isFulfilled: {
      displayName: 'IsFulfilled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderedAt: {
      displayName: 'OrderedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    orderReference: {
      displayName: 'OrderReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Marks a parts order as fully received and updates the supply-coordination state for the associated service call.
   */
  export interface Params {
    readonly componentDescription: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedCost?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFulfilled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly orderReference: ActionParam.PrimitiveType<'string'>;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a parts order as fully received and updates the supply-coordination state for the associated service call.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fulfillPartsOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fulfillPartsOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a parts order as fully received and updates the supply-coordination state for the associated service call.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} componentDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [estimatedCost]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFulfilled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [orderedAt]
 * @param {ActionParam.PrimitiveType<"string">} orderReference
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fulfillPartsOrder extends ActionDefinition<fulfillPartsOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fulfillPartsOrder';
    description: 'Marks a parts order as fully received and updates the supply-coordination state for the associated service call.';
    displayName: 'Fulfill Parts Order';
    modifiedEntities: {
      PartsOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: fulfillPartsOrder.ParamsDefinition;
    rid: 'ri.action.fulfill-parts-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'fulfill-parts-order';

    signatures: fulfillPartsOrder.Signatures;
  };
  apiName: 'fulfillPartsOrder';
  type: 'action';
  unsanitizedApiName: 'fulfill-parts-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const fulfillPartsOrder: fulfillPartsOrder = {
  apiName: 'fulfillPartsOrder',
  type: 'action',
  unsanitizedApiName: 'fulfill-parts-order',
  osdkMetadata: $osdkMetadata,
};
