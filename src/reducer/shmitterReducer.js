import { userReducer } from "./userReduser";
import { statsReducer } from "./statsReduser";
import { combineReducers } from "redux";



export const shmitterReducer = combineReducers({
    user: userReducer,
    stats: statsReducer
});

// export const rootReducer = (state, action) => {
//     {
//         user: userReducer(state.user, action),
//             stats: statsReducer(state.stats, action)
//     }
// }

/*
type State = {
    user: {
        name: string,
        avatar: string
    },
    stats: {
        followers: number,
        following: number
    }
}
*/




