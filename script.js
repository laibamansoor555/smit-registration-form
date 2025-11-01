import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";
import { getStorage, ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyBigniN7V43Bn99iz8LHnNynpGxnPi24-U",
  authDomain: "smit-registration-form-55555.firebaseapp.com",
  projectId: "smit-registration-form-55555",
  storageBucket: "smit-registration-form-55555.firebasestorage.app",
  messagingSenderId: "1086107519621",
  appId: "1:1086107519621:web:2a0f59fc867a057c39b7ec"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

const form = document.getElementById("admissionForm");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
const name = form.fullName.value;
  const email = form.email.value;
  const course = form.course.value;
  const city = form.city.value;
  const imageFile = form.photo.files[0];
try {
    let photoURL = "";

    if (imageFile) {
      const storageRef = ref(storage, `photos/${Date.now()}-${imageFile.name}`);
      await uploadBytes(storageRef, imageFile);
      photoURL = await getDownloadURL(storageRef);
    }

    await addDoc(collection(db, "admissions"), {
      name,
      email,
      course,
      city,
      photoURL,
      createdAt: new Date()
    });

    alert("✅ Form submitted successfully!");
    form.reset();
  } catch (error) {
    console.error("Error adding document: ", error);
    alert("❌ Something went wrong!");
  }
});