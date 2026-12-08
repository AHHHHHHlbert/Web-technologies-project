import Field from "../components/Field";
import Button from "../components/Button";

export default function Login() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <form className="flex flex-col gap-4 max-w-sm">
        <Field
          label="Email"
          type="email"
          className="flex flex-col"
          inputClassName="border p-2"
        />
        <Field
          label="Password"
          type="password"
          className="flex flex-col"
          inputClassName="border p-2"
        />
        <Button type="submit">Log in</Button>
      </form>
    </>
  );
}
