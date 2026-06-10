import api from '../../utils/api';

const ActionType = {
  RECEIVE_SERVICE_ACTIVITY: 'RECEIVE_SERVICE_ACTIVITY',
};

function receiveServicesActivityAction(activitys) {
  return {
    type: ActionType.RECEIVE_SERVICE_ACTIVITY,
    payload: {
      activitys,
    },
  };
}

function asyncPopulateServiceActivity(id_product_service) {
  return async (dispatch) => {
      try {
        const activitys = await api.getProductActivity(id_product_service)
        dispatch(receiveServicesActivityAction(activitys));
      } catch (error) {
        console.log(error.message);
      }
    };
}


export {
  ActionType,
  receiveServicesActivityAction,
  asyncPopulateServiceActivity
};