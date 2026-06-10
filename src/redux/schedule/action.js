import api from '../../utils/api';
import UserService from "utils/keycloak";
const ActionType = {
  RECEIVE_SCHEDULE: 'RECEIVE_SCHEDULE',
  RECEIVE_MYSCHEDULE: 'RECEIVE_MYSCHEDULE',
  ADD_SCHEDULE: 'ADD_SCHEDULE',
  UPDATE_SCHEDULE: 'UPDATE_SCHEDULE'
};

function receiveScheduleAction(schedule) {
  return {
    type: ActionType.RECEIVE_SCHEDULE,
    payload: {
      schedule,
    },
  };
}

function receiveMyScheduleAction(mySchedule) {
  return {
    type: ActionType.RECEIVE_MYSCHEDULE,
    payload: {
      mySchedule,
    },
  };
}


function addScheduleActionCreator({ id }) {
  return {
    type: ActionType.ADD_SCHEDULE,
    payload: {
      id,
    },
  };
}

function updateScheduleActionCreator({ id }) {
  return {
    type: ActionType.UPDATE_SCHEDULE,
    payload: {
      id,
    },
  };
}

function asyncPopulateSchedule({step}) {
  return async (dispatch) => {
      try {
        let status = '';
        if (step == 0) {
           status = 'PLAN'; 
        } else if(step == 1){
          status = 'CONFIRMED';
        }else if(step == 2){
          status = 'SCHEDULED';
        }else {
          status = '';
        }

        const schedule = await api.getScheduleStep({step: status, email: UserService.getUsername().email})
        dispatch(receiveScheduleAction(schedule));
      } catch (error) {
        console.log(error.message);
      }
    };
}

function asyncPopulateSchedules() {
  return async (dispatch) => {
      try {
        const schedule = await api.getSchedules(UserService.getUsername().email)
        dispatch(receiveScheduleAction(schedule));
      } catch (error) {
        console.log(error.message);
      }
    };
}

function asyncPopulateMySchedule() {
  return async (dispatch) => {
      try {
        const mySchedule = await api.getMySchedule(UserService.getUsername().email)
        dispatch(receiveMyScheduleAction(mySchedule));
      } catch (error) {
        console.log(error.message);
      }
    };
}


function asyncAddSchedule({ title, destination, planDate, period, status, email = UserService.getUsername().email, created_id = UserService.getUsername().sub, roles= UserService.getUsername().realm_access.roles['6'] }) {
  return async (dispatch) => {
    try {
      const { id } = await api.createSchedule({ title, destination, planDate, period, status, email, created_id, roles});
      dispatch(addScheduleActionCreator({ id }));
    } catch (error) {
      console.log(error.message);
    }
  };
}

function asyncUpdateSchedule({ plan, status, updated_id = UserService.getUsername().sub }) {
  return async (dispatch) => {
    try {
      const { id } = await api.updateSchedule({ plan, status, updated_id });
      dispatch(updateScheduleActionCreator({ id }));
    } catch (error) {
      console.log(error.message);
    }
  };
}

function updateSchedule({ idSchedule, title, destination, planDate, period, updated_id }) {
  return async (dispatch) => {
    try {
      const { id } = await api.updateDataSchedule({ idSchedule, title, destination, planDate, period, updated_id });
      dispatch(updateScheduleActionCreator({ id }));
    } catch (error) {
      console.log(error.message);
    }
  };
}

function updateScheduleApprove(...params) {
  return async (dispatch) => {
    try {
      const { id } = await api.updateScheduleApprove(...params);
      dispatch(updateScheduleActionCreator({ id }));
    } catch (error) {
      console.log(error.message);
    }
  };
}

function asyncDeleteSchedule({ id_schedule, deleted_id = UserService.getUsername().sub }) {
  return async (dispatch) => {
    try {
      const { id } = await api.deletedSchedule({ id_schedule, deleted_id });
      dispatch(updateScheduleActionCreator({ id }));
    } catch (error) {
      console.log(error.message);
    }
  };
}

function asyncReportSchedule(...params) {
  return async (dispatch) => {
      try {
        const schedule = await api.getReportSchedule(...params)

        if (schedule) {
          return schedule;
        } else {
          throw new Error('No data received');
        }  
      } catch (error) {
        console.log(error.message);
      }
    };
}

async function asyncCreateProject( ...args ) {
  try {
      const { data } = await api.asyncCreateProject(...args);
      return data
  } catch (error) {
      console.log(error.message);
  }
} 

async function asyncProject( id ) {
  try {
      const { data } = await api.asyncProject(id);
      return data
  } catch (error) {
      console.log(error.message);
  }
}

export {
  ActionType,
  receiveScheduleAction,
  asyncPopulateSchedules,
  asyncPopulateSchedule,
  asyncAddSchedule,
  updateSchedule,
  asyncUpdateSchedule,
  asyncPopulateMySchedule,
  asyncDeleteSchedule,
  asyncReportSchedule,
  asyncCreateProject,
  asyncProject,
  updateScheduleApprove
};