import api from '../../utils/api';

const ActionType = {
    RECEIVE_SHARE: 'RECEIVE_SHARE',
    DELETE_SHARE: 'DELETE_SHARE'
};
  
  function receiveShareAction(share) {
    return {
      type: ActionType.RECEIVE_SHARE,
      payload: {
        share,
      },
    };
  }

  function deleteShareAction(id) {
    return {
      type: ActionType.DELETE_SHARE,
      payload: {
        id,
      },
    };
  }

  function asyncGetScheduleSharing(schedule_id) {
    return async (dispatch) => {
        try {
          const share = await api.getScheduleShare(schedule_id)
          dispatch(receiveShareAction(share));
        } catch (error) {
          console.log(error.message);
        }
      };
  }

  function asyncDeleteScheduleSharing(id_share) {
    return async (dispatch) => {
        try {
          const { id } = await api.deleteScheduleShare(id_share)
          dispatch(deleteShareAction(id));
        } catch (error) {
          console.log(error.message);
        }
      };
  }

  export {
    ActionType,
    receiveShareAction,
    asyncGetScheduleSharing,
    asyncDeleteScheduleSharing
  };