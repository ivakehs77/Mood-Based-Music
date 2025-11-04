"use client";

type Mood = "happy" | "sad" | "chill" | "focus";

interface MoodSelectorProps {
  selectedMood: Mood | null;
  onMoodSelect: (mood: Mood) => void;
}

const moods: { value: Mood; label: string; emoji: string }[] = [
  { value: "happy", label: "Happy", emoji: "✨" },
  { value: "sad", label: "Sad", emoji: "🌙" },
  { value: "chill", label: "Chill", emoji: "🌊" },
  { value: "focus", label: "Focus", emoji: "⚡" },
];

export default function MoodSelector({
  selectedMood,
  onMoodSelect,
}: MoodSelectorProps) {
  return (
    <div className="flex flex-wrap gap-4 justify-center">
      {moods.map((mood) => (
        <button
          key={mood.value}
          onClick={() => onMoodSelect(mood.value)}
          className={`
            px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 ease-in-out
            backdrop-blur-sm border-2
            ${
              selectedMood === mood.value
                ? "bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-black shadow-2xl shadow-amber-500/50 transform scale-105 border-amber-400"
                : "bg-black/40 text-amber-200 hover:bg-black/60 border-amber-500/30 hover:border-amber-400/60 backdrop-blur-md"
            }
          `}
        >
          <span className="mr-2 text-lg">{mood.emoji}</span>
          {mood.label}
        </button>
      ))}
    </div>
  );
}

