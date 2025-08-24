import express from 'express';
import session from 'express-session';
import Keycloak from 'keycloak-connect';

const app = express();

const memoryStore = new session.MemoryStore();
app.use(session({
    secret: 'yourSecret',
    resave: false,
    saveUninitialized: true,
    store: memoryStore
}));

const keycloak = new Keycloak({ store: memoryStore });
app.use(keycloak.middleware());

app.get("/", keycloak.protect(), (req, res) => {
    res.send(req.kauth.grant.access_token.content);
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
