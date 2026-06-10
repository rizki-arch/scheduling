import { ActionType } from './action';

function shareReducer(share = [], action = {}) {
  switch (action.type) {
    case ActionType.RECEIVE_SHARE:
      return action.payload.share;
    default:
      return share;
  }
}

export default shareReducer;