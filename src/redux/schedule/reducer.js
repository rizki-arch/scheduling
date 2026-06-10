import { ActionType } from './action';

function scheduleReducer(schedule = [], action = {}) {
  switch (action.type) {
    case ActionType.ADD_SCHEDULE:
      return [...schedule, action.payload];
    case ActionType.UPDATE_SCHEDULE:
      return [...schedule, action.payload];
    case ActionType.RECEIVE_SCHEDULE:
      return action.payload.schedule;
    case ActionType.RECEIVE_MYSCHEDULE:
      return action.payload.mySchedule;
    default:
      return schedule;
  }
}

export default scheduleReducer;