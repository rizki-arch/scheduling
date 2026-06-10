import { ActionType } from './action';

function planReducer(plans = [], action = {}) {
  switch (action.type) {
    case ActionType.RECEIVE_PLAN:
      return action.payload.plans;
    default:
      return plans;
  }
}

export default planReducer;