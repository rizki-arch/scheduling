import api from '../../utils/api';
const ActionType = {
    RECEIVE_DOCUMENTATION: 'RECEIVE_DOCUMENTATION',
    ADD_DOCUMENTATION: 'ADD_DOCUMENTATION',
    ADD_APPROVAL: 'ADD_APPROVAL',
};

function receiveDocumentationAction(documentation) {
  return {
    type: ActionType.RECEIVE_DOCUMENTATION,
    payload: {
      documentation,
    },
  };
}

function addDocumentationActionCreator(status) {
  return {
    type: ActionType.ADD_DOCUMENTATION,
    payload: {
      status,
    },
  };
}

function addApprovalActionCreator(status) {
  return {
    type: ActionType.ADD_APPROVAL,
    payload: {
      status,
    },
  };
}

function asyncGetDocumentation(scheduleId) {
  return async (dispatch) => {
      try {
        const documentation = await api.getDocumentation(scheduleId);
        dispatch(receiveDocumentationAction(documentation));
      } catch (error) {
        console.log(error.message);
      }
    };
}

function asyncAddDocumentation({ plan, idProductService, idActivity, fileId, fileNumber }) {
  return async (dispatch) => {
    try {
      const { status } = await api.createDocumentation({ plan, idProductService, idActivity, fileId, fileNumber });
      dispatch(addDocumentationActionCreator({ status }));
    } catch (error) {
      console.log(error.message);
    }
  };
}

function asyncUpdateDocumentation({ plan, idProductService, idActivity, fileId, fileNumber }) {
  return async (dispatch) => {
    try {
      const { status } = await api.updateDocumentation({ plan, idProductService, idActivity, fileId, fileNumber });
      dispatch(addDocumentationActionCreator({ status }));
    } catch (error) {
      console.log(error.message);
    }
  };
}

function asyncSetApproval(arr) {
  return async (dispatch) => {
    try {
      const { status } = await api.createApproval(arr);
      dispatch(addApprovalActionCreator({ status }));
    } catch (error) {
      console.log(error.message);
    }
  };
}


export {
  ActionType,
  asyncGetDocumentation,
  asyncAddDocumentation,
  asyncUpdateDocumentation,
  asyncSetApproval
};