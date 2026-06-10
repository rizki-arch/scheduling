import { ActionType } from './action';

function updateReducer(data = {}, action = {}) {
  switch (action.type) {
    case ActionType.RECEIVE_OBJECT_SCHEDULE:
      return action.payload.data;
    default:
      return data;
  }
}

export default updateReducer;