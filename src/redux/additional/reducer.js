import { ActionType } from './action';

function additionalReducer(additional = [], action = {}) {
  switch (action.type) {
    case ActionType.ADD_ADDITIONAL:
      return [...additional, action.payload];
    case ActionType.UPDATE_ADDITIONAL:
      return [...additional, action.payload];
    case ActionType.RECEIVE_ADDITIONAL:
      return action.payload.additional;
    default:
      return additional;
  }
}

export default additionalReducer;