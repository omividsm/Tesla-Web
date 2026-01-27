import { AuthProvider } from '@/app/context/authcontext'
import React from 'react'
import SignupPage from './SignupPage'

function Page() {
  return (
   <AuthProvider>
    <SignupPage />   
    </AuthProvider>
  )
}

export default Page