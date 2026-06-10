import api from '../../utils/api';
const ActionType = {
    RECEIVE_OBJECT_SCHEDULE: 'RECEIVE_OBJECT_SCHEDULE',
};

function receiveScheduleAction(data) {
  return {
    type: ActionType.RECEIVE_OBJECT_SCHEDULE,
    payload: {
      data,
    },
  };
}

function asyncGetScheduleById(id) {
    return async (dispatch) => {
      try {
        let schedule = {}
        if(id === null){
          schedule = {};
        } else {
          schedule = await api.getScheduleById(id);
        }
        
        dispatch(receiveScheduleAction(schedule));
      } catch (error) {
        console.log(error.message);
      }
    };
}

export {
    ActionType,
    receiveScheduleAction,
    asyncGetScheduleById
};