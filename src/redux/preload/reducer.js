import { ActionType } from './action';

function preloadReducer(isObject = {}, action = {}) {
  switch (action.type) {
    case ActionType.RECEIVE_PRELOAD:
      return action.payload.isObject;
    case ActionType.ADD_PRELOAD:
      return [...isObject, action.payload];
    default:
      return isObject;
  }
}

export default preloadReducer;