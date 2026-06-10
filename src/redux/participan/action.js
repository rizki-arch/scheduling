import api from '../../utils/api';

const ActionType = {
    RECEIVE_PARTICIPANTS_DATA: 'RECEIVE_PARTICIPANTS_DATA',
};
  
  function receiveParticipanAction(participants) {
    return {
      type: ActionType.RECEIVE_PARTICIPANTS_DATA,
      payload: {
        participants,
      },
    };
  }

  function asyncParticipants(actual_activity_id) {
    return async (dispatch) => {
        try {
          const data = await api.getParticipant(actual_activity_id)
          dispatch(receiveParticipanAction(data));
        } catch (error) {
          console.log(error.message);
        }
      };
  }

  export {
    ActionType,
    receiveParticipanAction,
    asyncParticipants,
  };