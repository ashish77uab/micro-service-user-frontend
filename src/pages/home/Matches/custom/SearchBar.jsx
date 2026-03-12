import React, { useCallback } from "react";
import { setSearchQuery } from "../../../../redux/slices/matches.slice";
import { DemonsGoblinsIndicator } from "../custom/DemonsGoblinsIndicator"
import CustomSearchField from "../../../../components/common/CustomSearchField/CustomSearchField";
import CustomButton from "../../../../components/common/CustomButton/CustomButton";
import viewSelectPicksIcon from '../../../../assets/icons/components/viewSelectPicksIcon.png'
import { usePicks } from "../hooks/usePicks";
import { useSelector } from "react-redux";
const SearchBar = React.memo(({
  searchQuery,
  isMobile,
  isModalOpen,
  toggleModal,
  // handleSearchChange, 
  handleCancelSearch,
  dispatch,
  t,
  handleShowSelectPicksSections,
  searchInputRef
}) => {
  const { picks } = usePicks();
  const handleSearchInputChange = useCallback((e) => {
    dispatch(setSearchQuery(e.target.value));
  }, [dispatch]);



  const {
    page,
  } = useSelector((s) => s.matches);







  const disabledClear = !searchQuery && page <= 1;

  return <div className={`w-full gap-4 ${isMobile ? 'md:flex md:flex-row' : 'flex'} justify-between items-center`}>
    <div className="md:flex md:items-center gap-1 md:gap-3">
      <DemonsGoblinsIndicator
        setIsModalOpen={toggleModal}
        isModalOpen={isModalOpen}
        showIndicator={true}
      />
    </div>
    <div className="flex  justify-end items-center gap-1 md:gap-3">
      <CustomSearchField
        ref={searchInputRef}
        value={searchQuery}
        handleSearchInputChange={handleSearchInputChange}
        placeholder={t("placeholders.searchbyPlayer")}
        className="md:w-md"
        classInnerWrapper="!md:w-[40%] !w-[30%]"
        searchInnerWrapper="!w-full !h-full !max-w-full"
      />
      <CustomButton
        onClick={handleCancelSearch}
        disabled={disabledClear}
        className=" cursor-pointer border-primary text-foreground !rounded-4xl md:rounded-4xl"
      >
        {t("buttonText.cancel")}
      </CustomButton>
      <div className="!p-0 cursor-pointer !min-w-0 !min-h-0 !relative"
        onClick={handleShowSelectPicksSections}>
        <img src={viewSelectPicksIcon} width={50} height={50} />
        {picks?.length > 0 && (
          <span className="absolute z-40 -top-1 -left-1 bg-[#35C5CD] text-white font-bold rounded-full text-xs w-6 h-6 flex items-center justify-center shadow-md">
            {picks.length}
          </span>
        )}  </div>
    </div>

  </div>
}

);

SearchBar.displayName = 'SearchBar';
export default SearchBar;