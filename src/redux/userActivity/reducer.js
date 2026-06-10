import { ActionType } from './action';

function userActivityReducer(user_activity = [], action = {}) {
  switch (action.type) {
    case ActionType.RECEIVE_USER_ACTIVITY:
      return action.payload.user_activity;
    case ActionType.UPDATE_USER_ACTIVITY:
      return [...user_activity, action.payload];
    default:
      return user_activity;
  }
}

export default userActivityReducer;