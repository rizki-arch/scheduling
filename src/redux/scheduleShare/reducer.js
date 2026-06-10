import { ActionType } from './action';

function scheduleShareReducer(share = [], action = {}) {
  switch (action.type) {
    case ActionType.RECEIVE_SHARE:
      return action.payload.share;
    case ActionType.DELETE_SHARE:
      return [...share, action.payload];
    default:
      return share;
  }
}

export default scheduleShareReducer;