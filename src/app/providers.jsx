'use client'

import { ReduxProvider } from '../redux/ReduxProvider'
import { AuthProvider } from '../provider/AuthProvider'
import { Toaster } from 'react-hot-toast'

export function Providers({ children }) {
  return (
    <ReduxProvider>
      <AuthProvider>
        <div className="min-h-screen bg-slate-50">
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
                borderRadius: '12px',
                padding: '16px',
                fontSize: '14px',
                fontWeight: '500',
              },
              success: {
                iconTheme: {
                  primary: '#10b981',
                  secondary: '#fff',
                },
              },
              error: {
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
            containerStyle={{
              marginTop: '60px',
            }}
          />
          {children}
        </div>
      </AuthProvider>
    </ReduxProvider>
  )
}
