import { ActionType } from './action';

function usersReducer(users = [], action = {}) {
  switch (action.type) {
    case ActionType.RECEIVE_USERS:
      return action.payload.users;
    case ActionType.RECEIVE_EMPLOYEE:
      return action.payload.users;
    case ActionType.ADD_SCHEDULE:
      return [...users, action.payload];
    case ActionType.UPDATE_USERS:
      return [...users, action.payload];
    case ActionType.ADD_USERS_BATCH:
      return [...users, action.payload];
    case ActionType.RECEIVE_USER:
        return action.payload.users;
    default:
      return users;
  }
}

export default usersReducer;