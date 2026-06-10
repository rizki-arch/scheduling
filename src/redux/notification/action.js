import api from '../../utils/api';
import UserService from "utils/keycloak";

const ActionType = {
  RECEIVE_NOTIFICATION: 'RECEIVE_NOTIFICATION',
};

function receiveNotificationAction(notif) {
  return {
    type: ActionType.RECEIVE_NOTIFICATION,
    payload: {
        notif,
    },
  };
}

function asyncPopulateNotification() {
  return async (dispatch) => {
      try {
        const notif = await api.getNotification();
        dispatch(receiveNotificationAction(notif));
      } catch (error) {
        console.log(error.message);
      }
    };
}

export {
  ActionType,
  receiveNotificationAction,
  asyncPopulateNotification
};