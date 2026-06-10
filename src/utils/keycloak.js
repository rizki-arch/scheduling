import Keycloak from 'keycloak-js';

const _kc = new Keycloak({
  url: "https://auth.mutuapps.com:8443",
  realm: `${process.env.REACT_APP_API_REALM}`,
  clientId: "mutuapps-schedule-web"
 });

/**
 * Initializes Keycloak instance and calls the provided callback function if successfully authenticated.
 *
 * @param onAuthenticatedCallback
 */
 const initKeycloak = (onAuthenticatedCallback) => {
    _kc.init({
      onLoad: 'login-required',
      flow: 'standard',
      silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html',
      pkceMethod: 'S256',
      checkLoginIframe: false,
      enableLogging: true
    })
      .then((authenticated) => {
        if (!authenticated) {
          console.log("user is not authenticated..!");
        }
        onAuthenticatedCallback();
      })
      .catch(console.error);
  };

  const doLogin = _kc.login;

  const doLogout = _kc.logout;

  const getToken = () => _kc.token;

  const isLoggedIn = () => !!_kc.token;

  const updateToken = (successCallback) =>
    _kc.updateToken(5)
      .then(successCallback)
      .catch(doLogin);

  const getUsername = () => _kc.tokenParsed;

  const hasRole = (roles) => roles.some((role) => _kc.hasRealmRole(role));

  const UserService = {
    initKeycloak,
    doLogin,
    doLogout,
    isLoggedIn,
    getToken,
    updateToken,
    hasRole,
    getUsername
  };

  export default UserService;