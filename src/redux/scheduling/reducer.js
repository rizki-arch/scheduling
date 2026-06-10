import { ActionType } from './action';

function schedulingReducer(scheduling = [], action = {}) {
  switch (action.type) {
    case ActionType.ADD_SCHEDULING:
      return [...users, action.payload];
    case ActionType.UPDATE_SCHEDULING:
      return [...users, action.payload];
    case ActionType.RECEIVE_SCHEDULING:
        return action.payload;
    default:
      return scheduling;
  }
}

export default schedulingReducer;