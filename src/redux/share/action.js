import api from '../../utils/api';
import UserService from "utils/keycloak";

const ActionType = {
    RECEIVE_SHARE: 'RECEIVE_SHARE',
};

function receiveShareAction(share) {
  return {
    type: ActionType.RECEIVE_SHARE,
    payload: {
        share,
    },
  };
}

function asyncPopulateShare() {
  return async (dispatch) => {
      try {
        const share = await api.getShare({email: UserService.getUsername().email});
        dispatch(receiveShareAction(share));
      } catch (error) {
        console.log(error.message);
      }
    };
}

export {
  ActionType,
  receiveShareAction,
  asyncPopulateShare
};