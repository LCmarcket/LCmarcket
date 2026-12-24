/* =================================
   LC MARKET - FIREBASE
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
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const lcAuth = firebase.auth();
const lcDB = firebase.firestore();
window.lcAuth = lcAuth;
window.lcDB = lcDB;
lcAuth.setPersistence(
    firebase.auth.Auth.Persistence.LOCAL
);
/* =================================
   REGISTRAR USUARIO
   ================================= */
async function registrarUsuario(nombre, correo, contrasena) {
    const resultado = await lcAuth.createUserWithEmailAndPassword(
        correo,
        contrasena
    );
    await resultado.user.updateProfile({
        displayName: nombre
    });
    return resultado.user;
}
/* =================================
   INICIAR SESIÓN
   ================================= */
async function iniciarSesion(correo, contrasena) {
    const resultado = await lcAuth.signInWithEmailAndPassword(
        correo,
        contrasena
    );
    return resultado.user;
}
/* =================================
   CERRAR SESIÓN
   ================================= */
async function cerrarSesion() {
    await lcAuth.signOut();
}
