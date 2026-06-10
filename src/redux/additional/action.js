import api from '../../utils/api';
import UserService from "utils/keycloak";
const ActionType = {
  ADD_ADDITIONAL: 'ADD_ADDITIONAL',
  RECEIVE_ADDITIONAL: 'RECEIVE_ADDITIONAL',
  UPDATE_ADDITIONAL: 'UPDATE_ADDITIONAL'
};

function addAdditionalActionCreator({ id }) {
  return {
    type: ActionType.ADD_ADDITIONAL,
    payload: {
      id,
    },
  };
}

function updateAdditionalActionCreator({ id }) {
  return {
    type: ActionType.UPDATE_ADDITIONAL,
    payload: {
      id,
    },
  };
}

function receiveAdditionalAction(additional) {
  return {
    type: ActionType.RECEIVE_ADDITIONAL,
    payload: {
      additional,
    },
  };
}

function asyncAddAdditional({ plan, categoryJson, title, description, cost, participant, created_id = UserService.getUsername().sub}) {
  return async (dispatch) => {
    try {
      const { id } = await api.createAdditional({ plan, categoryJson, title, description, cost, participant, created_id });
      dispatch(addAdditionalActionCreator({ id }));
    } catch (error) {
      console.log(error.message);
    }
  };
}

function asyncUpdateAdditional({ idAdditional, plan, categoryJson, title, description, cost, participant, updated_id = UserService.getUsername().sub}) {
  return async (dispatch) => {
    try {
      const { id } = await api.updateAdditional({ idAdditional, plan, categoryJson, title, description, cost, participant, updated_id });
      dispatch(updateAdditionalActionCreator({ id }));
    } catch (error) {
      console.log(error.message);
    }
  };
}

function asyncPopulateAdditional(id_schedule) {
  return async (dispatch) => {
      try {
        const additional = await api.getAdditional(id_schedule);
        dispatch(receiveAdditionalAction(additional));
      } catch (error) {
        console.log(error.message);
      }
    };
}

export {
  ActionType,
  asyncAddAdditional,
  asyncPopulateAdditional,
  asyncUpdateAdditional
};