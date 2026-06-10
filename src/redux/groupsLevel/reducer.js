import { ActionType } from './action';

function levelReducer(level = [], action = {}) {
  switch (action.type) {
    case ActionType.ADD_LEVEL:
      return [...level, action.payload];
      case ActionType.RECEIVE_LEVEL:
        return action.payload.level;
      case ActionType.UPDATE_LEVEL:
        return [...level, action.payload];
    default:
      return level;
  }
}

export default levelReducer;