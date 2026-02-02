import React from "react";

const App: React.FC = () => {

  const studentName: string = "Marc Aries Bantasan";
  const course: string = "Information Technology";
  const isEnrolled: boolean = true;
  const subjects: string[] = [
    "Networking and Communication",
    "PROGIT2",
    "Database Management and Web Systems",
    "Introduction to Applications Development and Emerging Technologies",
    "Applications Development and Emerging Technologies",
    "Art Appreciation",
    "Ethics",
    "National Training Service Program 2"
  ];

  return (
    <>
      <h1>{studentName}</h1>
      <p>Course: {course}</p>
      <p>Status: {isEnrolled ? "Enrolled" : "Not Enrolled"}</p>
      <h3>Subjects:</h3>
      <ul>
        {subjects.map((subject, index) => (
          <li key={index}>{subject}</li>
        ))}
      </ul>
    </>
  );
};

export default App;
