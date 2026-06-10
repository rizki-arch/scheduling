import { ActionType } from './action';

function activityReducer(activity = [], action = {}) {
  switch (action.type) {
    case ActionType.ADD_ACTIVITY:
      return [...activity, action.payload];
    case ActionType.DELETE_ACTIVITY:
      return [...activity, action.payload];
    case ActionType.RECEIVE_ACTIVITY:
      return action.payload.activity;
    default:
      return activity;
  }
}

export default activityReducer;