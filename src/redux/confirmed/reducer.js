import { ActionType } from './action';

function confirmReducer(confirm = [], action = {}) {
  switch (action.type) {
    case ActionType.ADD_CONFIRM:
      return [...confirm, action.payload];
    case ActionType.RECEIVE_PARTICIPANTS:
      return action.payload.confirm;
    default:
      return confirm;
  }
}

export default confirmReducer;