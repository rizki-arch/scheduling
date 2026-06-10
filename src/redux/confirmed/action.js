import api from '../../utils/api';
const ActionType = {
  ADD_CONFIRM: 'ADD_CONFIRM',
  RECEIVE_PARTICIPANTS: 'RECEIVE_PARTICIPANTS'
};

function addParticipantsActionCreator(status) {
  return {
    type: ActionType.ADD_CONFIRM,
    payload: {
      status,
    },
  };
}

function receiveParticipantsAction(confirm) {
  return {
    type: ActionType.RECEIVE_PARTICIPANTS,
    payload: {
      confirm,
    },
  };
}


function asyncAddParticipants(data) {
  return async (dispatch) => {
    try {
      const { status } = await api.createParticipants(data);
      dispatch(addParticipantsActionCreator({ status }));
    } catch (error) {
      console.log(error.message);
    }
  };
}

function asyncPopulateParticipants(idSchedule) {
  return async (dispatch) => {
      try {
        const participants = await api.getParticipants(idSchedule)
        dispatch(receiveParticipantsAction(participants));
      } catch (error) {
        console.log(error.message);
      }
    };
}


export {
  ActionType,
  addParticipantsActionCreator,
  asyncAddParticipants,
  asyncPopulateParticipants
};