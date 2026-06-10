import api from '../../utils/api';

const ActionType = {
    ADD_INVENTORY: 'ADD_INVENTORY',
    UPDATE_INVENTORY: 'UPDATE_INVENTORY',
    RECEIVE_INVENTORY: 'RECEIVE_INVENTORY'
};

function receiveInventoryAction(inventory) {
    return {
        type: ActionType.RECEIVE_INVENTORY,
        payload: {
            inventory,
        },
    };
}

function addInventoryActionCreator({ id }) {
    return {
      type: ActionType.ADD_INVENTORY,
      payload: {
        id,
      },
    };
}

async function asyncPopulateInventory() {
    try {
        const inventory = await api.getInventory()
        return inventory
    } catch (error) {
        console.log(error.message);
    }
    // return async (dispatch) => {
    //     try {
    //         const inventory = await api.getInventory()
    //         dispatch(receiveInventoryAction(inventory));
    //     } catch (error) { 
    //         console.log(error.message);
    //     }
    // };
}

async function asyncPopulateInventoryTools(actual_activity_id) {
    try {
        const inventory = await api.getTools(actual_activity_id)
        return inventory
    } catch (error) {
        console.log(error.message);
    }
}

function asyncAddInventory(...args) {
    return async (dispatch) => {
      try {
        const { id } = await api.createInventory(...args);
        dispatch(addInventoryActionCreator({ id }));
      } catch (error) {
        console.log(error.message);
      }
    };
}

export {
    ActionType,
    receiveInventoryAction,
    asyncPopulateInventory,
    asyncPopulateInventoryTools,
    asyncAddInventory
};