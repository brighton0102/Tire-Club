export const endpoints = {
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
    verifyEmail: '/auth/verify-email',
    me: '/auth/me',
    logout: '/auth/logout',
  },
  vehicles: '/vehicles',
  checks: '/checks',
  trips: '/trips',
  deals: '/deals',
  branches: '/branches',
} as const;
