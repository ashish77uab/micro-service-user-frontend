export function getCorrectColor(isCorrect) {
    const barColor =
        isCorrect === null
            ? 'bg-gray-400'
            : isCorrect
                ? 'bg-gradient-to-r from-[#22C55E] to-[#16A34A]'
                : 'bg-[#DC2626]';

    const textColor =
        isCorrect === null
            ? 'text-gray-400'
            : isCorrect
                ? 'text-[#16A34A]'
                : 'text-[#DC2626]';



    const borderColor = isCorrect === null ? 'border-none' : isCorrect ? "border-[#22C55E]" : "border-red-500";

    return { barColor, textColor, borderColor };
}