'use client'

import { Provider } from 'react-redux'
import dynamic from 'next/dynamic'
import { store, persistor } from './store'

// Dynamically import PersistGate to avoid SSR
const PersistGate = dynamic(
  () => import('redux-persist/integration/react').then(mod => mod.PersistGate),
  { ssr: false }
);

export function ReduxProvider({ children }) {
  return (
    <Provider store={store}>
      {persistor ? <PersistGate loading={null} persistor={persistor}>{children}</PersistGate> : children}
    </Provider>
  )
}
