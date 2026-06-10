import api from '../../utils/api';

const ActionType = {
    ADD_SCHEDULING: 'ADD_SCHEDULING',
    UPDATE_SCHEDULING: 'UPDATE_SCHEDULING',
    RECEIVE_SCHEDULING: 'RECEIVE_SCHEDULING'
};

function receiveSchedulingAction(scheduling) {
    return {
        type: ActionType.RECEIVE_SCHEDULING,
        payload: {
            scheduling,
        },
    };
}

function addSchedulingActionCreator({ id }) {
    return {
      type: ActionType.ADD_SCHEDULING,
      payload: {
        id,
      },
    };
}

function asyncPopulateScheduling() {
    return async (dispatch) => {
        try {
            const inventory = await api.getInventory()
            dispatch(receiveInventoryAction(inventory));
        } catch (error) {
            console.log(error.message);
        }
    };
}

async function asyncAddScheduling( ...args ) {
    try {
        const { id, ticket } = await api.createScheduling(...args);
        return ticket
    } catch (error) {
        console.log(error.message);
    }
}

async function asyncAddSchedulingActivity( ...args ) {
    try {
        const { data } = await api.createSchedulingActivity(...args);
        return data.id
    } catch (error) {
        console.log(error.message);
    }
}

async function asyncAddSchedulingObject( ...args ) {
    try {
        const { data } = await api.createSchedulingObject(...args);
        return data
    } catch (error) {
        console.log(error.message);
    }
}

async function asyncGetScheduling( id ) {
    try {
        const data = await api.selectScheduling(id);
        return data
    } catch (error) {
        console.log(error.message);
    }
}

async function asyncGetObject( id ) {
    try {
        const data = await api.searchScheduling(id);
        return data
    } catch (error) {
        console.log(error.message);
    }
}


export {
    ActionType,
    receiveSchedulingAction,
    asyncPopulateScheduling,
    asyncGetScheduling,
    asyncAddScheduling,
    asyncAddSchedulingActivity,
    asyncGetObject,
    asyncAddSchedulingObject
};