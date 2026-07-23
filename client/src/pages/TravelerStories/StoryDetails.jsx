import { useParams } from "react-router-dom";

export default function StoryDetails() {
  const { id } = useParams();

  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <h1 className="text-4xl font-bold">Story Saikat#{id}</h1>

      {/* <p className="mt-4 text-gray-600">
        Story Details page is under development.
      </p> */}
    </div>
  );
}
