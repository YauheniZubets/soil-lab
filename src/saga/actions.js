export const ADD_OBJECT_REQUESTED = 'ADD_OBJECT_REQUESTED';
export const DEL_OBJECT_REQUESTED = 'DEL_OBJECT_REQUESTED';
export const ADD_PHVAL_REQUESTED = 'ADD_PHVAL_REQUESTED';

export const addObjectRequested = () => ({
  type: ADD_OBJECT_REQUESTED,
});

export const delObjectRequested = (params) => ({ //параметры в сагу
  type: DEL_OBJECT_REQUESTED,
  payload: params
});

export const addPhValRequested = (params) => ({ //параметры в сагу значения ph
  type: ADD_PHVAL_REQUESTED,
  payload: params
});
