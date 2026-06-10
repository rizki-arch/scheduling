import api from '../../utils/api';
import UserService from "utils/keycloak";
const ActionType = {
  RECEIVE_ACTIVITY: 'RECEIVE_ACTIVITY',
  ADD_ACTIVITY: 'ADD_ACTIVITY',
  DELETE_ACTIVITY: 'DELETE_ACTIVITY',
};

function receiveActivityAction(activity) {
  return {
    type: ActionType.RECEIVE_ACTIVITY,
    payload: {
      activity,
    },
  };
}

function addActivityActionCreator({ id }) {
  return {
    type: ActionType.ADD_ACTIVITY,
    payload: {
      id,
    },
  };
}

function deleteActivityActionCreator({ id }) {
  return {
    type: ActionType.DELETE_ACTIVITY,
    payload: {
      id,
    },
  };
}

function asyncPopulateActivity(id_schedule) {
  return async (dispatch) => {
      try {
        let activity = {}
        if(id_schedule === null){
          activity = [];
        } else {
          activity = await api.getActivity(id_schedule);
        }
        
        dispatch(receiveActivityAction(activity));
      } catch (error) {
        console.log(error.message);
      }
    };
}

function asyncPopulateActivityByIdScheduleGroupBy(id_schedule) {
  return async (dispatch) => {
      try {
        const result = await api.getActivityByIdScheduleGroupBy(id_schedule);
          if (result) {
            return result;
          } else {
            throw new Error('No data received');
          }      
      } catch (error) {
          console.log('Error fetching data:', error.message);
          throw error;
      }
    };
}

function asyncActivityByEmail({id_schedule, email= UserService.getUsername().email}) {

  return async (dispatch) => {
      try {
       const activity = await api.getActivityByEmail({id_schedule, email});
       dispatch(receiveActivityAction(activity));
      } catch (error) {
        console.log(error.message);
      }
    };
}

function asyncAddActivity({ isoDate, plan, description = "", created_id = UserService.getUsername().sub}) {
  return async (dispatch) => {
    try {
      const { id } = await api.createActivity({ isoDate, plan, description, created_id });
      dispatch(addActivityActionCreator({ id }));
    } catch (error) {
      console.log(error.message);
    }
  };
}

function asyncUpdateActivity({ description, activityId, updated_id = UserService.getUsername().sub}) {
  return async (dispatch) => {
    try {
      const { id } = await api.updateActivity({ description, activityId, updated_id });
      dispatch(addActivityActionCreator({ id }));
    } catch (error) {
      console.log(error.message);
    }
  };
}

function asyncDeleteActivity({ value, deleted_id = UserService.getUsername().sub}) {
  return async (dispatch) => {
    try {
      const { id } = await api.deleteActivity({ value, deleted_id });
      dispatch(deleteActivityActionCreator({ id }));
    } catch (error) {
      console.log(error.message);
    }
  };
}

export {
  ActionType,
  receiveActivityAction,
  asyncPopulateActivity,
  asyncActivityByEmail,
  asyncAddActivity,
  asyncUpdateActivity,
  asyncDeleteActivity,
  asyncPopulateActivityByIdScheduleGroupBy
};