import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RegisterForm() {
  const [data, setData] = useState({
    name: "",
    course: "",
    days: "",
    timing: ""
  });

  const navigate = useNavigate();

  const submitForm = async () => {
    await addDoc(collection(db, "students"), data);
    navigate("/students");
  };

  return (
    <div className="form-box">
      <h2>Course Registration</h2>
      <input placeholder="Student Name" onChange={e => setData({...data, name:e.target.value})}/>
      <input placeholder="Course Name" onChange={e => setData({...data, course:e.target.value})}/>
      <input placeholder="Days (Sat-Tue-Thu)" onChange={e => setData({...data, days:e.target.value})}/>
      <input placeholder="Timing (9AM - 11AM)" onChange={e => setData({...data, timing:e.target.value})}/>
      <button onClick={submitForm}>Submit</button>
    </div>
  );
}
