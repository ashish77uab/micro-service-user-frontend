import { getCorrectColor } from "./helpers";

const PickProgressBar = ({ progress, isCorrect, showLabel, scores }) => {



  const correctColor = getCorrectColor(isCorrect);

  

  return (
    <div className="relative w-full bg-gray-200 rounded-full h-2.5">
      <div
        className={`h-full rounded-full transition-all duration-500 ${correctColor?.barColor}`}
        style={{ width: `${progress}%` }}
      />

      {showLabel && scores > 0 && (
        <div className="absolute -top-6 left-0 w-full flex items-center">
          <span
            className={`text-xs font-semibold ${correctColor?.textColor} transition-all duration-300`}
            style={{
              marginLeft: `calc(${progress}% - 12px)  `,
            }}
          >
            {scores}
            {/* {isLive && (
              <span className="ml-1 text-red-500 animate-pulse">●</span>
            )} */}
          </span>
        </div>
      )}
    </div>
  );
};

export default PickProgressBar;