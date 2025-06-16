import React, { use } from 'react';
import { AuthContext } from '../auth provider/AuthProvider';

const useAuth = () => {
    const AuthInfo = use(AuthContext);
    return AuthInfo
};

export default useAuth;