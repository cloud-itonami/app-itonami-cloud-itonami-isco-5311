import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace restockSupplyItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isConsumable: {
      displayName: 'IsConsumable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    itemId: {
      displayName: 'ItemId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    itemName: {
      displayName: 'ItemName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastRestockedAt: {
      displayName: 'LastRestockedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Robot-assisted or manual replenishment of a supply item's stock quantity.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConsumable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itemId: ActionParam.PrimitiveType<'string'>;

    readonly itemName: ActionParam.PrimitiveType<'string'>;

    readonly lastRestockedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Robot-assisted or manual replenishment of a supply item's stock quantity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: restockSupplyItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<restockSupplyItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Robot-assisted or manual replenishment of a supply item's stock quantity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConsumable]
 * @param {ActionParam.PrimitiveType<"string">} itemId
 * @param {ActionParam.PrimitiveType<"string">} itemName
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRestockedAt]
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface restockSupplyItem extends ActionDefinition<restockSupplyItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'restockSupplyItem';
    description: "Robot-assisted or manual replenishment of a supply item's stock quantity.";
    displayName: 'Restock Supply Item';
    modifiedEntities: {
      SupplyItem: {
        created: true;
        modified: false;
      };
    };
    parameters: restockSupplyItem.ParamsDefinition;
    rid: 'ri.action.restock-supply-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'restock-supply-item';

    signatures: restockSupplyItem.Signatures;
  };
  apiName: 'restockSupplyItem';
  type: 'action';
  unsanitizedApiName: 'restock-supply-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const restockSupplyItem: restockSupplyItem = {
  apiName: 'restockSupplyItem',
  type: 'action',
  unsanitizedApiName: 'restock-supply-item',
  osdkMetadata: $osdkMetadata,
};
