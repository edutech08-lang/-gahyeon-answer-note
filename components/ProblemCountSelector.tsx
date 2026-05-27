"use client";

interface Props {
  count: number;
  onCountChange: (count: number) => void;
}

const COUNTS = [3, 5, 7, 10, 15, 20];

export default function ProblemCountSelector({ count, onCountChange }: Props) {
  return (
    <div className="w-full">
      <h2 className="text-lg font-semibold text-neutral-300 mb-3">
        문제 개수 선택
        <span className="ml-2 text-blue-400 font-bold">{count}개</span>
      </h2>
      <div className="flex flex-wrap gap-2">
        {COUNTS.map((c) => (
          <button
            key={c}
            onClick={() => onCountChange(c)}
            className={`
              w-14 h-11 rounded-lg font-semibold text-base
              transition-all duration-150
              ${count === c
                ? "bg-blue-600 text-white"
                : "bg-neutral-900 border border-neutral-700 text-neutral-400 hover:border-neutral-500 hover:text-white"
              }
            `}
          >
            {c}개
          </button>
        ))}
      </div>
    </div>
  );
}
