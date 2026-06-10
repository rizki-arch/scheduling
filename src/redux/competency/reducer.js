import { ActionType } from './action';

function competencyReducer(competency = [], action = {}) {
  switch (action.type) {
    case ActionType.RECEIVE_COMPETENCY:
      return action.payload.competency;
    default:
      return competency;
  }
}

export default competencyReducer;