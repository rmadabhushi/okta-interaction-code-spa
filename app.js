import { OktaAuth } from 'https://cdn.jsdelivr.net/npm/@okta/okta-auth-js/+esm';

const oktaAuth = new OktaAuth({
  issuer: 'https://integrator-3863631.okta.com/oauth2/default',
  clientId: '0oa110oicxdNrfDf2698',
  redirectUri: 'http://localhost:3000/callback.html',
  scopes: ['openid', 'profile', 'email'],
  pkce: true
});

document.getElementById('loginBtn').addEventListener('click', async () => {
  try {
    const meta = await oktaAuth.token.prepareTokenParams();

    console.log("CODE VERIFIER:", meta.codeVerifier);
    console.log("CODE CHALLENGE:", meta.codeChallenge);

    await oktaAuth.token.getWithRedirect({
      responseType: 'code'
    });

  } catch (err) {
    console.error("LOGIN ERROR:", err);
  }
});