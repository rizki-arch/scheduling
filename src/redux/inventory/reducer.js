import { ActionType } from './action';

function inventoryReducer(inventory = [], action = {}) {
  switch (action.type) {
    case ActionType.ADD_INVENTORY:
        return [...inventory, action.payload];
    case ActionType.UPDATE_INVENTORY:
        return [...inventory, action.payload];
    // case ActionType.RECEIVE_INVENTORY:
    //   return action.payload.inventory;
    default:
      return inventory;
  }
}

export default inventoryReducer;