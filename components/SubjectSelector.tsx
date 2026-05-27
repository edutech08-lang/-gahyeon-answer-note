"use client";

import { Subject } from "@/types";

interface Props {
  selected: Subject | null;
  onSelect: (subject: Subject) => void;
}

const SUBJECTS: { name: Subject; emoji: string }[] = [
  { name: "국어", emoji: "📚" },
  { name: "영어", emoji: "🌍" },
  { name: "수학", emoji: "📐" },
  { name: "과학", emoji: "🔬" },
  { name: "역사", emoji: "🏛️" },
];

export default function SubjectSelector({ selected, onSelect }: Props) {
  return (
    <div className="w-full">
      <h2 className="text-lg font-semibold text-neutral-300 mb-3">과목 선택</h2>
      <div className="flex flex-wrap gap-2">
        {SUBJECTS.map((s) => {
          const isSelected = selected === s.name;
          return (
            <button
              key={s.name}
              onClick={() => onSelect(s.name)}
              className={`
                flex items-center gap-2 px-5 py-2.5 rounded-lg border font-medium text-base
                transition-all duration-150 cursor-pointer
                ${isSelected
                  ? "bg-blue-600 border-blue-500 text-white"
                  : "bg-neutral-900 border-neutral-700 text-neutral-300 hover:border-neutral-500 hover:text-white"
                }
              `}
            >
              <span>{s.emoji}</span>
              {s.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
