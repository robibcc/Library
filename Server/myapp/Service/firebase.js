const admin = require('firebase-admin');
const serviceAccount = require('../ecomarce-5d6be-firebase-adminsdk-fbsvc-ca9c8ff8fb.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

module.exports = { admin, db };
