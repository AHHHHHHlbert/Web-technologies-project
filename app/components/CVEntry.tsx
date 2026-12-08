import { type ReactNode } from "react";

type CVEntryProps = {
  title: string;
  employer: string;
  date: string;
  children?: ReactNode;
};

export default function CVEntry(props: CVEntryProps) {
  return (
    <div className="mb-4">
      <h3 className="font-bold">
        {props.title}, {props.employer} ({props.date})
      </h3>
      {props.children}
    </div>
  );
}
