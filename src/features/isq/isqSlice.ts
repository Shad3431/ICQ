import {createSlice} from "@reduxjs/toolkit";

const rootSlice = createSlice({
    name: "isq",
    initialState: {
        user: {},
        stats: {}
    },
    reducers: {
        user: (state, action) => {
            state.user = action.payload;
        },
        stats: (state, action) => {
            state.stats = action.payload;
        }
    }
});

export const { user, stats } = rootSlice.actions;
export default rootSlice.reducer;

const statsSlice = createSlice({
    name: "stats",
    initialState: {
        followers: 0,
        following: 0
    },
    reducers: {
        changeStats: (state, action) => {
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-expect-error
            const res = state[action.payload.statsType] + action.payload.sum;
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-expect-error
            state[action.payload.statsType] = res >= 0 ? res : 0;
        }
    }
});

export const { changeStats } = statsSlice.actions;
export default statsSlice.reducer;


const userSlice = createSlice({
    name: "user",
    initialState: {
        name: "Monster",
        avatar: "https://gravatar.com/avatar/000?d=monsterid"
    },
    reducers: {
        changeAvatar: (state, action) => {
            state.avatar = action.payload || state.avatar;
        }
    }
});

export const { changeAvatar } = userSlice.actions;
export default userSlice.reducer;