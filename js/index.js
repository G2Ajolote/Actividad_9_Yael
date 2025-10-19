  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";
  import { getFirestore,collection, addDoc } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";
  
  let boton = document.querySelector("#guardar")
  //export { datos } from "./elementos.js";

  const firebaseConfig = {
    apiKey: "AIzaSyAfFtdipoFLrcY5q5b32ILgNnN10c9IN-4",
    authDomain: "testform-efd1a.firebaseapp.com",
    projectId: "testform-efd1a",
    storageBucket: "testform-efd1a.firebasestorage.app",
    messagingSenderId: "233228132297",
    appId: "1:233228132297:web:4163f19cf2e84c4fd11218",
    measurementId: "G-5SQYCGSRX3"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const db = getFirestore(app);

console.log(boton)
boton.addEventListener("click",  async function(){
  try {
    const docRef = await addDoc(collection(db, "users"), {
        first: nombre.value,
        last: apellido.value,
        born: fecha.value
  });
  console.log("Document written with ID: ", docRef.id);
} catch (e) {
  console.error("Error adding document: ", e);
}
})
