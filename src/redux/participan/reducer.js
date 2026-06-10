import { ActionType } from './action';

function participantsReducer(participants = [], action = {}) {
  switch (action.type) {
    case ActionType.RECEIVE_PARTICIPANTS_DATA:
      return action.payload.participants;
    default:
      return participants;
  }
}

export default participantsReducer;