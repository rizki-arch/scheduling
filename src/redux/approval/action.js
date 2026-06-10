import api from '../../utils/api';
import UserService from "utils/keycloak";

const ActionType = {
  RECEIVE_APPROVAL: 'RECEIVE_APPROVAL',
  UPDATE_APPROVAL: 'UPDATE_APPROVAL',
};

function receiveApprovalFinal(result) {
  return {
    type: ActionType.RECEIVE_APPROVAL,
    payload: result,
  };
}

function updateApprovalActionCreator(result) {
  return {
    type: ActionType.UPDATE_APPROVAL,
    payload: result,
  };
}

function asyncApprovalFinal(id_schedule) {
  return async (dispatch) => {
      try {
       const result = await api.getApprovalFinal(id_schedule);
        if (result) {
          dispatch(receiveApprovalFinal(result));
          return result;
        } else {
          throw new Error('No data received');
        }      
      } catch (error) {
        console.log('Error fetching data:', error.message);
        throw error;
      }
    };
}

function asyncUpdateApproval({ id_schedule, email, status, updated_at}) {
  return async (dispatch) => {
      try {
       const result = await api.putApproval({ id_schedule, email, status, updated_at});
       dispatch(updateApprovalActionCreator(result));
      } catch (error) {
        console.log(error.message);
      }
    };
}

export {
  ActionType,
  receiveApprovalFinal,
  asyncApprovalFinal,
  asyncUpdateApproval,
};