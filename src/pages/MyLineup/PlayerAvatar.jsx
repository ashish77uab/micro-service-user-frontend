import { getCorrectColor } from "./helpers";

const PlayerAvatar = ({ image, name, isCorrect, size = "md", lineupStatus }) => {
  const sizes = {
    sm: { outer: "w-14 h-14", inner: "w-12 h-12" },
    md: { outer: "w-14 h-14", inner: "w-12 h-12" },
  };

  return (
    <div
      className={`${sizes[size].outer} rounded-full flex items-center justify-center
        border-2 ${lineupStatus !== "pending" ? getCorrectColor(isCorrect).borderColor : 'border border-none'}`}
    >
      <div
        className={`${sizes[size].inner} rounded-full bg-gradient-to-br
          from-green-400 to-green-600 overflow-hidden flex items-center justify-center`}
      >
        {image ? (
          <img src={image} className="w-full h-full object-cover" />
        ) : (
          <span className="text-white font-bold text-xl">
            {name?.charAt(0)}
          </span>
        )}
      </div>
    </div>
  );
};

export default PlayerAvatar;
