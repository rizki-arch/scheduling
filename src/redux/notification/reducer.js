import { ActionType } from './action';

function notificationReducer(notif = [], action = {}) {
  switch (action.type) {
    case ActionType.RECEIVE_NOTIFICATION:
      return action.payload.notif;
    default:
      return notif;
  }
}

export default notificationReducer;