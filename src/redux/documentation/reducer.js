import { ActionType } from './action';

function documentationReducer(documentation = [], action = {}) {
  switch (action.type) {
    case ActionType.RECEIVE_DOCUMENTATION:
      return action.payload.documentation;
    case ActionType.ADD_DOCUMENTATION:
      return [...documentation, action.payload];
    case ActionType.ADD_APPROVAL:
      return [...documentation, action.payload];
    default:
      return documentation;
  }
}

export default documentationReducer;