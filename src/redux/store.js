import { configureStore } from '@reduxjs/toolkit';
import { createWrapper } from 'next-redux-wrapper';
import userReducer from './slices/userSlice';
import carDetailsAndQuestionsReducer from './slices/carDetailsAndQuestionsSlice';
import { persistReducer, persistStore, FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE } from 'redux-persist';
import { carPersistConfig, userPersistConfig } from './persistConfig';

const makeStore = () => {
  const store = configureStore({
    reducer: {
      user: persistReducer(userPersistConfig, userReducer),
      carDetailsAndQuestions: persistReducer(carPersistConfig, carDetailsAndQuestionsReducer),
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
      }),
    devTools: process.env.NODE_ENV !== 'production',
  });

  if (typeof window !== 'undefined') {
    store.__persistor = persistStore(store); // client-side only
  }

  return store;
};

export const wrapper = createWrapper(makeStore, {
  debug: process.env.NODE_ENV !== 'production',
});

export const store = makeStore();
export const persistor = typeof window !== 'undefined' ? persistStore(store) : null;
export default store;
