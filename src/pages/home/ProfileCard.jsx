import CustomButton from "../../components/common/CustomButton/CustomButton"
import ChatWrapper from "../../components/Auth/Chat/ChatWrapper"

const ProfileCard = ({ board, isVarient }) => {
  if (isVarient) {
    return (
      <div className="bg-[#35C5CD1F] rounded-2xl p-6 flex flex-col items-center justify-center gap-3 w-full m">

        <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white">
          <img src="/assets/images/png/profile-image.png" alt={board?.name} className="w-full h-full object-cover" />
        </div>

        <h3 className="text-base font-medium text-gray-800 text-center">{board?.name}</h3>
        <p className="text-sm text-gray-600 text-center">Points - {board?.points}</p>
        <div className="flex gap-2 w-full">
          <CustomButton
            className="!min-w-0 min-h-8 bg-[#F2F2F2] rounded-full flex-1"
            classChildren="!w-auto text-sm !font-normal"
            buttonType="primaryOutline"
          >
            More
          </CustomButton>
          <CustomButton
            className="!min-w-0 min-h-8 bg-[#F2F2F2] rounded-full flex-1"
            classChildren="!w-auto text-sm !font-normal"
            buttonType="primaryOutline"
          >
            Less
          </CustomButton>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-3xl py-1 w-full  px-3.5 bg-whiteSmoke border border-MatchesBorder md:flex-col lg:flex-row flex items-start md:items-center gap-1.8">
      <ChatWrapper
        className="!p-0 !gap-3.5 bg-transparent"
        points={board?.points}
        profileImgClass="!border-none !w-16.25 !h-16.25 max-2xl:!w-11.5 max-2xl:!h-11.5"
        title={board?.name}
        titleStyle={"!text-base max-sm:!text-sm"}
        isNotChatMode={true}

      />
      <div className="flex w-full md:w-[70%] justify-center items-center gap-3 max-sm:gap-2">
        <CustomButton
          className="!min-w-25 min-h-10.25 max-lg:min-h-8 max-2xl:min-h-8 rounded-full max-sm:flex-1"
          classChildren="!w-auto text-sm !font-normal"
          buttonType="primary"
        >
          More
        </CustomButton>
        <CustomButton
          className="!min-w-25 min-h-10.25 max-lg:min-h-8 max-2xl:min-h-8 rounded-full max-sm:flex-1"
          classChildren="!w-auto text-sm !font-normal"
          buttonType="primaryOutline"
        >
          Less
        </CustomButton>
      </div>
    </div>
  )
}

export default ProfileCard
