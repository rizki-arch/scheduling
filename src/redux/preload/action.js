import api from '../../utils/api';
import UserService from "utils/keycloak";

const ActionType = {
  RECEIVE_PRELOAD: 'RECEIVE_PRELOAD',
  ADD_PRELOAD: 'ADD_PRELOAD'
};

function receivePreloadAction(isObject) {
  return {
    type: ActionType.RECEIVE_PRELOAD,
    payload: {
        isObject,
    },
  };
}

function receiveAddPreloadAction() {
  return {
    type: ActionType.ADD_PRELOAD,
    payload: {
      isObject: [],
    },
  };
}

function asyncAddPreload({ name, email, status, params, id_user= UserService.getUsername().sub, owner=  UserService.getUsername().email}) {
  return async (dispatch) => {
      try {
        await api.postSettings({name, email, status, params, id_user, owner});
      } catch (error) {
        console.log(error.message);
      }
    };
}

function asyncUpdatePreload({ id, name, email, status, params, id_user= UserService.getUsername().sub, owner=  UserService.getUsername().email}) {
  return async (dispatch) => {
      try {
        await api.putSettings({id, name, email, status, params, id_user, owner});
      } catch (error) {
        console.log(error.message);
      }
    };
}

function asyncDeletePreload(params) {
  return async (dispatch) => {
      try {
        await api.deleteSettings(params);
      } catch (error) {
        console.log(error.message);
      }
  };
}

function asyncGetPreloadObjectById(id) {
  return async (dispatch) => {
      try {
       const isObject =  await api.getHierarchyObjectById(id);
        dispatch(receivePreloadAction(isObject));
      } catch (error) {
        console.log(error.message);
      }
  };
}

function asyncGetShareObjectById(id) {
  return async (dispatch) => {
      try {
       const isObject =  await api.getShareObjectById(id);
        dispatch(receivePreloadAction(isObject));
      } catch (error) {
        console.log(error.message);
      }
  };
}

export {
  ActionType,
  receivePreloadAction,
  asyncAddPreload,
  asyncUpdatePreload,
  asyncDeletePreload,
  asyncGetPreloadObjectById,
  asyncGetShareObjectById,
};