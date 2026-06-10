import { ActionType } from './action';

function serviceActivityReducer(activitys = [], action = {}) {
  switch (action.type) {
    case ActionType.RECEIVE_SERVICE_ACTIVITY:
      return action.payload.activitys;
    default:
      return activitys;
  }
}

export default serviceActivityReducer;