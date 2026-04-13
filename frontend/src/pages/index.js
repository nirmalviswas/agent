import React from 'react';

export const LoginPage = React.lazy(() => import('./Login').then(m => ({ default: m.Login })));
export const SignupPage = React.lazy(() => import('./Signup').then(m => ({ default: m.Signup })));
