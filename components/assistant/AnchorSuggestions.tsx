'use client';

interface AnchorSuggestionsProps {
  anchors: string[];
}

export default function AnchorSuggestions({ anchors }: AnchorSuggestionsProps) {
  return (
    <div>
      <p className="text-xs text-gray-500 mb-2">Ancres suggerees :</p>
      <div className="flex flex-wrap gap-2">
        {anchors.map((anchor, i) => (
          <span
            key={i}
            className="bg-gray-100 text-gray-800 text-xs px-3 py-1.5 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors"
            onClick={() => navigator.clipboard.writeText(anchor)}
            title="Cliquer pour copier"
          >
            {anchor}
          </span>
        ))}
      </div>
    </div>
  );
}
