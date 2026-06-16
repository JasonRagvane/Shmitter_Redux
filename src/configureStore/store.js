import { createStore } from "redux";
import { shmitterReducer } from "../reducer/shmitterReducer";

export const store = createStore(shmitterReducer);