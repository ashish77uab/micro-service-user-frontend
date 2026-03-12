import React from 'react'
import CustomButton from '../../../../components/common/CustomButton/CustomButton'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function PlayerNavigation({handlePrevPlayer,handleNextPlayer,canGoPrev,canGoNext}) {
  return (
    <div className="absolute left-2 right-2 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-10">
          <CustomButton
            onClick={handlePrevPlayer}
            disabled={!canGoPrev}
            className={`pointer-events-auto !min-w-5 !min-h-5 p-4 !rounded-full flex items-center justify-center transition-all shadow-lg ${
              canGoPrev
                ? "bg-white hover:bg-gray-100 text-gray-700 cursor-pointer"
                : "bg-gray-200 text-gray-400 cursor-not-allowed opacity-50"
            }`}
            aria-label="Previous player"
          >
            <ChevronLeft size={24} />
          </CustomButton>

          <CustomButton
            onClick={handleNextPlayer}
            disabled={!canGoNext}
            className={`pointer-events-auto !min-w-5 !min-h-5 p-4 !rounded-full flex items-center justify-center transition-all shadow-lg ${
              canGoNext
                ? "bg-white hover:bg-gray-100 text-gray-700 cursor-pointer"
                : "bg-gray-200 text-gray-400 cursor-not-allowed opacity-50"
            }`}
            aria-label="Next player"
          >
            <ChevronRight size={24} />
          </CustomButton>
        </div>
  )
}
