import React, { useMemo } from 'react'
import CustomButton from '../../../../components/common/CustomButton/CustomButton'
import { Calendar } from 'lucide-react'
import { formatDateWithTime } from '../../../../constants/utility'
import { getProbabilityResult, ProbabilityEmoji } from './ProbabilityEmoji'
import { useSelector } from 'react-redux'

export default function PlayerHeader({ name, fantasyPlayer, oddDetails, fantasyMatch, homeTeamName, handleMoreClick, getButtonClass, isMore, isLess, handleLessClick, }) {


  const {
    playerDetails,
    selectedPlayerProjection
  } = useSelector((state) => state.matches);



  const { goblin, demon } = useSelector(
    state => state.general.siteDetails?.oddsSetting
  );




  const { showLess, showMore } = useMemo(() => {
    const odds =
      Object.values(selectedPlayerProjection?.odds ?? {})?.[0]?.dp3 ??
      selectedPlayerProjection?.value;

    const { action } = getProbabilityResult(odds, { goblin, demon });

    return {
      showMore: action === "both" || action === "more",
      showLess: action === "both",
    };
  }, [selectedPlayerProjection?.odds, selectedPlayerProjection?.value, goblin, demon]);







  return (
    <div className="bg-card px-6 pt-6 pb-4">
      <div className="flex items-start justify-between mb-4">
        <div className="flex relative items-center gap-8">
          {/* Player Image */}
          <div className="w-12 h-12 relative rounded-full overflow-hidden bg-gray-to-white-100 flex-shrink-0">
            {fantasyPlayer?.image ? (
              <img
                src={fantasyPlayer.image}
                alt={name}
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src="/assets/images/png/jersey.png"
                alt="player"
                className="w-full h-full "
              />
            )}

          </div>

          <div >
            <h2 className="text-lg  font-bold text-gray-to-white-900">{name}</h2>
            <p className="text-sm text-gray-to-white-500">{homeTeamName}</p>
          </div>
          {(Object.values(selectedPlayerProjection?.odds ?? {})?.[0]?.dp3 ??
            selectedPlayerProjection?.value) && (
              <div className="absolute cursor-pointer  -bottom-1 left-[2.5rem]  py-1 gap-1 items-center">
                <ProbabilityEmoji odds={Object.values(selectedPlayerProjection?.odds ?? {})?.[0]?.dp3 ??
                  selectedPlayerProjection?.value} variant="productDetail" />
              </div>
            )}
        </div>

        <div>


          <div className="flex px-2 items-center justify-center gap-1">
            <span className="text-2xl font-normal flex items-center gap-1 justify-center ">
              {selectedPlayerProjection?.value ?? '-'}
            </span>
            <span className="text-sm text-start px-1 font-medium  ">
              {playerDetails.marketName || ""}
            </span>
          </div>
          <div className="flex gap-3 justify-center items-center">
            {showMore && <CustomButton
              onClick={handleMoreClick}
              className={getButtonClass(isMore)}
            >
              More
            </CustomButton>}
            {showLess && <CustomButton
              onClick={handleLessClick}
              className={getButtonClass(isLess)}
            >
              Less
            </CustomButton>}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm text-gray-600 max-w-[16em] bg-player-details-table-header px-3 py-2 rounded-full">
        <Calendar size={16} className="text-primary-text-to-white" />
        <span className="text-primary-text-to-white">
          {formatDateWithTime(fantasyMatch?.matchTimeUtc)}
        </span>
      </div>
    </div>
  )
}
