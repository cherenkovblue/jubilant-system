const express = require('express');
const passport = require('passport');
const { isGoogleAuthEnabled } = require('../config/auth');

const router = express.Router();

router.get('/google', (req, res, next) => {
  if (!isGoogleAuthEnabled()) {
    return res.status(503).json({ message: 'OAuth provider not configured' });
  }

  return passport.authenticate('google', {
    scope: ['profile', 'email'],
    prompt: 'select_account'
  })(req, res, next);
});

router.get('/google/callback', (req, res, next) => {
  if (!isGoogleAuthEnabled()) {
    return res.status(503).json({ message: 'OAuth provider not configured' });
  }

  return passport.authenticate('google', (err, user) => {
    if (err) {
      return next(err);
    }

    if (!user) {
      return res.status(401).json({ message: 'Authentication failed' });
    }

    return req.logIn(user, (loginError) => {
      if (loginError) {
        return next(loginError);
      }

      return res.json({ user });
    });
  })(req, res, next);
});

router.post('/logout', (req, res, next) => {
  if (!req.user) {
    return res.status(204).send();
  }

  return req.logout((err) => {
    if (err) {
      return next(err);
    }

    if (req.session) {
      req.session.destroy((sessionError) => {
        if (sessionError) {
          return next(sessionError);
        }

        res.clearCookie('connect.sid');
        return res.status(204).send();
      });
    } else {
      res.clearCookie('connect.sid');
      return res.status(204).send();
    }
  });
});

router.get('/me', (req, res) => {
  if (!req.user) {
    return res.status(401).json({ message: 'Not authenticated' });
  }

  return res.json({ user: req.user });
});

module.exports = router;
