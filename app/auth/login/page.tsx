import { AuthProvider } from '@/app/context/authcontext'
import React from 'react'
import AdminLogin_page from './AdminLogin_page'

function Page() {
  return (
   <AuthProvider>
    <AdminLogin_page />   
    </AuthProvider>
  )
}

export default Page