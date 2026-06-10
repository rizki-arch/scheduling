import api from '../../utils/api';

const ActionType = {
  RECEIVE_SERVICE: 'RECEIVE_SERVICE',
  ADD_SERVICE: 'ADD_SERVICE',
  UPDATE_SERVICE: 'UPDATE_SERVICE'
};

function receiveServicesAction(services) {
  return {
    type: ActionType.RECEIVE_SERVICE,
    payload: {
      services,
    },
  };
}

function addNotificationAction(id) {
  return {
    type: ActionType.ADD_SERVICE,
    payload: {
      id,
    },
  };
}

function updateNotificationAction(id) {
  return {
    type: ActionType.UPDATE_SERVICE,
    payload: {
      id,
    },
  };
}

function asyncPopulateService() {
  return async (dispatch) => {
      try {
        const services = await api.getServices()
        dispatch(receiveServicesAction(services));
      } catch (error) {
        console.log(error.message);
      }
    };
}

function addNotificationService({ title, destination, scheduleId}) {
  return async (dispatch) => {
      try {
        const notification = await api.createNotificationServices({ title, destination, scheduleId})
        dispatch(addNotificationAction(notification));
      } catch (error) {
        console.log(error.message);
      }
    };
}

function updateUserActivity(scheduleId) {
  return async (dispatch) => {
      try {
        const notification = await api.updateNotificationServices(scheduleId)
        dispatch(updateNotificationAction(notification));
      } catch (error) {
        console.log(error.message);
      }
    };
}

export {
  ActionType,
  receiveServicesAction,
  asyncPopulateService,
  addNotificationService,
  updateUserActivity
};