
/* =================================
   LC MARKET - AUTENTICACIÓN
   ================================= */

const firebaseConfig = {
    apiKey: "AIzaSyDBPWx8OUo8xWYAPWVuTACUs8gbOP9mMok",
    authDomain: "lcmarcket-447c0.firebaseapp.com",
    projectId: "lcmarcket-447c0",
    storageBucket: "lcmarcket-447c0.firebasestorage.app",
    messagingSenderId: "792923204035",
    appId: "1:792923204035:web:9628117751d214f82b3576",
    measurementId: "G-7XRDX1C4VQ"
};

// INICIAR FIREBASE
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

const lcAuth = firebase.auth();

window.lcAuth = lcAuth;

// MANTENER SESIÓN
lcAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);

// REGISTRAR USUARIO
async function registrarUsuario(nombre, correo, contrasena) {
    try {
        const resultado = await lcAuth.createUserWithEmailAndPassword(
            correo.trim(),
            contrasena
        );

        await resultado.user.updateProfile({
            displayName: nombre.trim()
        });

        return { correcto: true };

    } catch (error) {
        return {
            correcto: false,
            mensaje: error.message
        };
    }
}

// INICIAR SESIÓN
async function iniciarSesion(correo, contrasena) {
    try {
        await lcAuth.signInWithEmailAndPassword(
            correo.trim(),
            contrasena
        );

        return { correcto: true };

    } catch (error) {
        return {
            correcto: false,
            mensaje: error.message
        };
    }
}

// CERRAR SESIÓN
async function cerrarSesion() {
    await lcAuth.signOut();
}
