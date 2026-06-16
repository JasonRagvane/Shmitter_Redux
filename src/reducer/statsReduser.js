
import { CHANGE_STATS } from "../actions/statsActions";


const initialState = {
    followers: 100,
    following: 100,
};


export const statsReducer = (state = initialState, action) => {
    if (action.type === CHANGE_STATS) {
        const res = state[action.payload.statsType] + action.payload.sum;
        return { ...state, [action.payload.statsType]: res };
    }

    return state;


}
