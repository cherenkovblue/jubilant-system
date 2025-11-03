const passport = require('passport');
const { Strategy: GoogleStrategy } = require('passport-google-oauth20');

let strategyInitialized = false;
let googleStrategyEnabled = false;

function createUserProfile(profile) {
  return {
    id: profile.id,
    displayName: profile.displayName,
    email: profile.emails && profile.emails.length > 0 ? profile.emails[0].value : null,
    avatar: profile.photos && profile.photos.length > 0 ? profile.photos[0].value : null,
    provider: profile.provider
  };
}

function initializeAuth() {
  if (strategyInitialized) {
    return;
  }

  passport.serializeUser((user, done) => {
    done(null, user);
  });

  passport.deserializeUser((user, done) => {
    done(null, user);
  });

  const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_CALLBACK_URL } = process.env;

  if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET || !GOOGLE_CALLBACK_URL) {
    console.warn('Google OAuth credentials are not fully set; skipping Google strategy setup.');
    strategyInitialized = true;
    return;
  }

  passport.use(
    new GoogleStrategy(
      {
        clientID: GOOGLE_CLIENT_ID,
        clientSecret: GOOGLE_CLIENT_SECRET,
        callbackURL: GOOGLE_CALLBACK_URL
      },
      (accessToken, refreshToken, profile, done) => {
        const user = createUserProfile(profile);
        return done(null, user);
      }
    )
  );

  googleStrategyEnabled = true;
  strategyInitialized = true;
}

module.exports = {
  initializeAuth,
  isGoogleAuthEnabled: () => googleStrategyEnabled
};
