import api from '../../utils/api';
import UserService from "utils/keycloak";
const ActionType = {
    RECEIVE_PLAN: 'RECEIVE_PLAN',
};

function receivePlanAction(plans) {
  return {
    type: ActionType.RECEIVE_PLAN,
    payload: {
        plans,
    },
  };
}

function asyncPopulatePlan() {
  return async (dispatch) => {
      try {
        const plans = await api.getScheduleStep({step: 'PLAN', email: UserService.getUsername().email})
        dispatch(receivePlanAction(plans));
      } catch (error) {
        console.log(error.message);
      }
    };
}

function asynInjectPlan(data) {
  return async (dispatch) => {
      try {
        const plans = [data];
        dispatch(receivePlanAction(plans));
      } catch (error) {
        console.log(error.message);
      }
    };
}


export {
  ActionType,
  receivePlanAction,
  asyncPopulatePlan,
  asynInjectPlan
};