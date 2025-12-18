export const isResetCodeValid = (expireCode) => {
    if (!expireCode) return false;
  
    const now = new Date();
    const expires = new Date(expireCode);
  
    return expires > now;
};
  