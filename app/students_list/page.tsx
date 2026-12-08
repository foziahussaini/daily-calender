import studentsData from "../data/students.json";

export default function StudentsListPage() {
  return (
    <main className="p-8 w-full max-w-2xl mx-auto flex flex-col items-center justify-center">
   <h1 className="text-2xl font-bold text-center text-purple-900">Students List</h1>
      <ul className="mt-4 space-y-2 w-full text-center text-purple-800">
        {studentsData.students.map((student) => (
          <li key={student.id}>
              {student.name}
          </li>
        ))}
      </ul>
    </main>
  );
}
