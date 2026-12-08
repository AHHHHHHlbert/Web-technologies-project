import CVEntry from "../components/CVEntry";

export default function CV() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-4">My CV</h1>
      <CVEntry title="Intern" employer="Some Company" date="2025">
        <p>Describe what you did here.</p>
      </CVEntry>
      <CVEntry title="Student" employer="My School" date="2024-now">
        <p>Describe your studies here.</p>
      </CVEntry>
    </>
  );
}
