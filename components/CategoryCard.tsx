"use client";

interface Props {
  name: string;
  icon: string;
}

export default function CategoryCard({ name, icon }: Props) {
  return (
    <div className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-xl cursor-pointer">

      <div className="text-4xl mb-2">
        {icon}
      </div>

      <h2 className="text-lg font-semibold">
        {name}
      </h2>

    </div>
  );
}