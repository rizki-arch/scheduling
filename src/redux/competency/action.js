import api from 'utils/api';

const ActionType = {
    RECEIVE_COMPETENCY: 'RECEIVE_COMPETENCY',
};

function receiveCompetencyAction(competency) {
  return {
    type: ActionType.RECEIVE_COMPETENCY,
    payload: {
      competency,
    },
  };
}

function asyncPopulateCompetency(userId) {
  return async (dispatch) => {
      try {
        const competency = await api.getCompetency(userId)
        dispatch(receiveCompetencyAction(competency));
      } catch (error) {
        console.log(error.message);
      }
    };
}

export {
  ActionType,
  receiveCompetencyAction,
  asyncPopulateCompetency
};