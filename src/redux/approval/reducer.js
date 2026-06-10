import { ActionType } from './action';

function approvalReducer(approval = [], action = {}) {
  switch (action.type) {
    case ActionType.UPDATE_APPROVAL:
      return [...approval, action.payload];
    case ActionType.RECEIVE_APPROVAL:
      return action.payload;
    default:
      return approval;
  }
}

export default approvalReducer;