"use client";
import { useState, useRef, useEffect } from "react";
import MoreIcon from "../../../assets/icons/components/MoreIcon";
import ProfileImage from "../../../assets/images/profile-image.png";
import { formatTimeToAMPM } from "../../../constants/utility";
import CustomButton from "../../common/CustomButton/CustomButton";
import CopyToClipboard from "react-copy-to-clipboard";
import toast from "react-hot-toast";

const ChatWrapper = ({
  time = false,
  description = false,
  titleStyle,
  points,
  isNotChatMode = false,
  className,
  profileContentClass,
  userName,
  isFullScreen,
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };

    if (showMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showMenu]);



  const onCopyhandler = () => {
    setShowMenu(false);
    toast.success("Message copied successfully!");

  }

  return (
    <div
      className={`relative mb-3 ${isFullScreen
        ? " w-[40%] min-h-[8%]  py-2.5  px-3"
        : " w-[91%] min-h-[6%]  py-1.5  px-2"
        } rounded-xl bg-accent text-foreground flex justify-between items-center gap-1.5 ${className}`}
    >
      {isNotChatMode ? (
        <img
          src={ProfileImage}
          className={`w-11 h-11 rounded-full border border-primary self-start `}
          alt="Profile"
        />
      ) : null}

      <div
        className={`w-full h-full flex flex-col  justify-end gap-1 ${profileContentClass}`}
      >
        <div className="text-foreground w-full flex justify-between items-center">
          <div>
            <h4 className={`text-sm font-medium ${titleStyle}`}>
              {userName || "Lebron James"}
            </h4>
            {isNotChatMode
              ? points && (
                <h5 className="text-sm max-sm:text-xs">Points - {points}</h5>
              )
              : null}
          </div>
          {time ? (
            <div className="flex justify-center items-center gap-2 relative">
              <h4 className="text-xs font-normal text-foreground">
                {formatTimeToAMPM(time)}
              </h4>
              <span
                className="cursor-pointer text-foreground"
                onClick={() => setShowMenu((prev) => !prev)}
              >
                <MoreIcon />
              </span>

              {showMenu && (
                <div
                  ref={menuRef}
                  className="absolute top-6 right-0 bg-card border border-border rounded-lg shadow-md z-10"
                >
                  <CopyToClipboard
                    text={description || ""}
                    onCopy={onCopyhandler}
                  >
                    <CustomButton
                      // onClick={handleCopy}
                      className="!px-3 !p-1 !py-1.5 !text-sm h!over:cursor-pointer !text-foreground !w-full !text-left"
                    >
                      Copy
                    </CustomButton>
                  </CopyToClipboard>
                </div>
              )}
            </div>
          ) : null}
        </div>

        <p className="text-xs font-normal text-foreground whitespace-normal break-words break-all">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ChatWrapper;
