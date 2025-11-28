export default function DepartmentPage() {

  const data = {
    name: "Computer Science & Engineering",
    description: "Department focusing on programming, AI, ML and development.",
    faculty: ["Dr. Rajesh", "Prof. Anita", "Mrs. Neha", "Mr. Vinay"],
    email: "cse@college.edu",
    phone: "9876543210",
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>{data.name} Department</h1>
      <p><b>About:</b> {data.description}</p>

      <h3>Faculty Members:</h3>
      <ul>
        {data.faculty.map((member, i) => (
          <li key={i}>{member}</li>
        ))}
      </ul>

      <h3>Contact:</h3>
      <p>Email: {data.email}</p>
      <p>Phone: {data.phone}</p>
    </div>
  );
}
