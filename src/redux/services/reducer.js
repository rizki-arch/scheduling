import { ActionType } from './action';

function servicesReducer(services = [], action = {}) {
  switch (action.type) {
    case ActionType.RECEIVE_SERVICE:
      return action.payload.services;
    case ActionType.ADD_SERVICE:
      return [...services, action.payload];
    case ActionType.UPDATE_SERVICE:
      return [...services, action.payload];
    default:
      return services;
  }
}

export default servicesReducer;