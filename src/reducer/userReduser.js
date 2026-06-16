import { CHANGE_NAME, CHANGE_AVATAR } from "../actions/userActions";

const initialState = {
    name: "Robot",
    avatar: "https://gravatar.com/avatar/000?d=robohash",
};



export const userReducer = (state = initialState, action) => {
    switch (action.type) {
        case CHANGE_NAME:
            return { ...state, name: action.payload || state.name }
        case CHANGE_AVATAR:
            return { ...state, avatar: action.payload || state.avatar }
        default:
            return state
    }
}