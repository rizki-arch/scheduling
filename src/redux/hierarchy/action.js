import api from '../../utils/api';
import UserService from "utils/keycloak";

const ActionType = {
  RECEIVE_HIERARCHY: 'RECEIVE_HIERARCHY',
  ADD_HIERARCHY: 'ADD_HIERARCHY'
};

function receiveHierarchyAction(hierarchy) {
  return {
    type: ActionType.RECEIVE_HIERARCHY,
    payload: {
        hierarchy,
    },
  };
}

function receiveAddSettingAction() {
  return {
    type: ActionType.ADD_HIERARCHY,
    payload: {
      hierarchy: [],
    },
  };
}

function asyncPopulateHierarchy(groups) {
  return async (dispatch) => {
      try {
        const hierarchy = await api.getHierarchy({id_user: UserService.getUsername().sub, groups});
        dispatch(receiveHierarchyAction(hierarchy));
      } catch (error) {
        console.log(error.message);
      }
    };
}

function asyncAddSetting({ name, email, status, params, id_user= UserService.getUsername().sub, owner=  UserService.getUsername().email}) {
  return async (dispatch) => {
      try {
        await api.postSettings({name, email, status, params, id_user, owner});
        dispatch(receiveAddSettingAction());
      } catch (error) {
        console.log(error.message);
      }
    };
}

function asyncGetHierarchyObjectById(id) {
  return async (dispatch) => {
      try {
       const hierarchy =  await api.getHierarchyObjectById(id);
        dispatch(receiveHierarchyAction(hierarchy));
      } catch (error) {
        console.log(error.message);
      }
  };
}

export {
  ActionType,
  receiveHierarchyAction,
  asyncPopulateHierarchy,
  asyncAddSetting,
  asyncGetHierarchyObjectById,
};