import { StorageKeys } from "@/helpers/enum";
import { loginFn, logoutFn, craeteUserFn, getAllUserFn } from "@/services/http.service"; 
import type { Module } from "vuex/types/index.js";

export interface UserState {
  user: any | null;
  token: string | null;
}

const user: Module<UserState, any> = {
  namespaced: true,
  state: {
    user: JSON.parse(localStorage.getItem(StorageKeys.user) || "null"),
    token: localStorage.getItem(StorageKeys.token),
  },
  mutations: {
    SET_TOKEN(state: any, token: any) {
      state.token = token;
      localStorage.setItem(StorageKeys.token, token);
    },
    SET_USER(state: any, user: any) {
      state.user = user;
      localStorage.setItem(StorageKeys.user, JSON.stringify(user));
    },
    LOGOUT(state: any) {
      state.user = null;
      state.token = null;
      localStorage.removeItem(StorageKeys.user);
      localStorage.removeItem(StorageKeys.token);
    },
  },

  actions: {
    async LogIn(
      { commit }: { commit: any },
      { email, password }: { email: any; password: any }
    ) {
      const response: any = await loginFn(email, password);
      if (response.token) {
        commit("SET_TOKEN", response.token);
      }
      return response;
    },

    LogOut({ commit }: { commit: any }) {
      logoutFn();
      commit("LOGOUT");
    },

    async CreateUser(
      { commit }: { commit: any },
      { name, email, password, img_url }: { name: string; email: string; password: string; img_url: string }
    ) {
      const response: any = await craeteUserFn(name, email, password, img_url);

      if (response?.data?.user) {
        commit("SET_USER", response.data.user);
      }

      return response;
    },

    async GetAllUsers() {
      try {
        const response: any = await getAllUserFn();
        return response;
      } catch (error) {
        console.error("Vuex GetAllUsers Error:", error);
        throw error;
      }
    },
  },
};

export default user;
