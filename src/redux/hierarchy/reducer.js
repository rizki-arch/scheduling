import { ActionType } from './action';

function hierarchyReducer(hierarchy = [], action = {}) {
  switch (action.type) {
    case ActionType.RECEIVE_HIERARCHY:
      return action.payload.hierarchy;
    case ActionType.ADD_HIERARCHY:
      return [...hierarchy, action.payload];
    default:
      return hierarchy;
  }
}

export default hierarchyReducer;