import { createStore } from "vuex";
import userModule from "./modules/user.module";

export interface RootState {}

export default createStore<RootState>({
  modules: {
    user: userModule,
  },
});
