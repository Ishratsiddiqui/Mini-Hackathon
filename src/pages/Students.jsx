import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import { useEffect, useState } from "react";

export default function Students() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const snapshot = await getDocs(collection(db, "students"));
      setStudents(snapshot.docs.map(doc => doc.data()));
    };
    fetchData();
  }, []);

  return (
    <div className="students-box">
      <h2>Registered Students</h2>
      {students.map((s, i) => (
        <div className="card" key={i}>
          <p><b>Name:</b> {s.name}</p>
          <p><b>Course:</b> {s.course}</p>
          <p><b>Days:</b> {s.days}</p>
          <p><b>Timing:</b> {s.timing}</p>
        </div>
      ))}
    </div>
  );
}
