import React, { useMemo } from "react";
import { useSelector } from "react-redux";

export default function PlayerStats({
  averageScore,
  oddLessValue,
  statsData,
  graphData,
  yAxisValues,
  CHART_HEIGHT,
  projectionLinePosition,
  maxScore,
}) {


  const {
    playerDetails,
  } = useSelector((state) => state.matches);


  const getBarsWithColors = useMemo(() => {
    if (!oddLessValue) return graphData.map(() => "green");
    return graphData.map((stat) =>
      stat.scoreValue < oddLessValue ? "red" : "green"
    );
  }, [graphData, oddLessValue]);

  if (statsData.length === 0) {
    return (
      <div className="p-6">
        <div className="text-center py-8 text-gray-500">
          No match data available yet.
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Stats Table */}
        <div className="border border-border rounded p-4">
          <table className="w-full p-2">
            <thead className="bg-player-details-table-header p-2">
              <tr className="text-left border-b border-border">
                <th className="text-xs py-5 text-center font-medium text-primary-text-to-white pb-2">
                  {playerDetails?.marketName}
                </th>
                <th className="text-xs py-5 text-center font-medium text-primary-text-to-white pb-2">
                  Opponent
                </th>
                <th className="text-xs py-5 text-center font-medium text-primary-text-to-white pb-2">
                  Match Time
                </th>
              </tr>
            </thead>
            <tbody>
              {statsData.map((stat, index) => (
                <tr key={index} className="border-b border-border">
                  <td className="py-3 text-sm text-center text-gray-to-white-900 font-medium">
                    {stat.totalScore}
                  </td>
                  <td className="py-3 text-sm text-center text-gray-to-white-700">
                    {stat.opponent}
                  </td>
                  <td className="py-3 text-sm text-center text-gray-to-white-700">
                    {stat.matchTime}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Chart */}
        <div className="flex flex-col justify-end">
          {graphData.length > 0 ? (
            <>
              <div className="relative mb-4">
                {/* Y-axis labels */}
                <div
                  className="absolute left-0 top-0 flex flex-col justify-between text-xs text-gray-500"
                  style={{ height: `${CHART_HEIGHT}px` }}
                >
                  {yAxisValues.map((val, idx) => (
                    <span key={idx} className="text-right w-10 -mt-2">
                      {val}
                    </span>
                  ))}
                </div>

                <div
                  className="ml-12 relative"
                  style={{ height: `${CHART_HEIGHT}px` }}
                >
                  <div className="h-full flex items-end justify-start gap-3 relative">
                    {graphData.map((stat, index) => {
                      const barHeightPx =
                        (stat.scoreValue / maxScore) * CHART_HEIGHT;
                      const barColor = getBarsWithColors[index];

                      return (
                        <div
                          key={index}
                          className="flex-1 flex flex-col items-center group relative"
                          style={{ maxWidth: "60px" }}
                        >
                          {/* Tooltip */}
                          <div
                            className="absolute left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-[#35C5CD] text-white font-bold text-xs rounded py-1 px-2 whitespace-nowrap z-20"
                            style={{ bottom: `${barHeightPx + 8}px` }}
                          >
                            {stat.scoreValue}
                          </div>
                          {/* Bar */}
                          <div
                            className={`w-full rounded-t transition-all ${barColor === "red"
                              ? "bg-red-500 hover:bg-red-600"
                              : "bg-green-500 hover:bg-green-600"
                              }`}
                            style={{
                              height: `${Math.max(barHeightPx, 6)}px`,
                            }}
                          />
                        </div>
                      );
                    })}
                  </div>

                  {oddLessValue > 0 && (
                    <div
                      className="absolute left-0 right-0 pointer-events-none"
                      style={{
                        bottom: `${projectionLinePosition}px`,
                      }}
                    >
                      <div className="border-t-2 border-dashed border-gray-500 relative">
                        <span className="absolute -right-2 -top-4 text-xs text-gray-to-white-600 bg-card px-1 font-medium whitespace-nowrap">
                          Proj. {oddLessValue}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-player-details-table-header rounded-lg py-3 px-4 text-center">
                <div className="text-xs text-[#35C5CD] mb-1">
                  Average last 5
                </div>
                <div className="text-2xl font-bold text-[#35C5CD]">
                  {Number(averageScore).toFixed(2)}
                </div>
              </div>
            </>
          ) : (
            <div className="h-48 flex items-center justify-center text-gray-500 text-sm">
              No scored matches available for graph
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
