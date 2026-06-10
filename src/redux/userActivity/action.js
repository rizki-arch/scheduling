import api from '../../utils/api';
import UserService from "utils/keycloak";
const ActionType = {
    RECEIVE_USER_ACTIVITY: 'RECEIVE_USER_ACTIVITY',
    UPDATE_USER_ACTIVITY: 'UPDATE_USER_ACTIVITY'
};

function receiveUserActivityAction(user_activity) {
  return {
    type: ActionType.RECEIVE_USER_ACTIVITY,
    payload: {
        user_activity,
    },
  };
}

function deleteUserActivityAction({ id }) {
    return {
      type: ActionType.UPDATE_USER_ACTIVITY,
      payload: {
        id,
      },
    };
  }

function asyncPopulateUserActivity(id) {
  return async (dispatch) => {
      try {
        const user_activity = await api.getUserActivityByIdActivity(id)
        dispatch(receiveUserActivityAction(user_activity));
      } catch (error) {
        console.log(error.message);
      }
    };
}

function asyncDeleteUserActivity(id_activity) {
    return async (dispatch) => {
        try {
          const {id} = await api.deleteUserActivityById({ id: id_activity, deleted_id: UserService.getUsername().sub })
          dispatch(deleteUserActivityAction({id}));
        } catch (error) {
          console.log(error.message);
        }
      };
}


export {
  ActionType,
  receiveUserActivityAction,
  asyncPopulateUserActivity,
  asyncDeleteUserActivity
};