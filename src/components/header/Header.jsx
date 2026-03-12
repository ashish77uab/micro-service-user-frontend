import React, { useCallback, useEffect, useMemo, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import CustomButton from "../common/CustomButton/CustomButton";
import CustomDropdown from "../common/CustomDropdown/CustomDropdown";
import { useDispatch, useSelector } from "react-redux";
import { getUserInfo, userLogout } from "../../redux/thunk/auth.thunk";
import StreamDfs from "../../../public/assets/images/svg/StreamDfs.svg";
import { getSiteDetails } from "../../redux/thunk/general.thunk";
import logo from "../../assets/icons/components/logo.png";
import NavChatIcon from "../../assets/images/NavChatIcon.webp";
import PlusIcon from "../../assets/images/plus.png";
import { useTranslation } from "react-i18next";
import useSocket from "../../socket/hooks/useMySocket";
import { getAccessToken } from "../../network/storageUtils";
import { SOCKET_EVENTS, SOCKET_URLS } from "../../socket/config";
import { updateWalletBalance } from "../../redux/slices/auth.slice";
import { GetInitials } from "../../constants/utility";
import { loadleagues } from "../../redux/thunk/leagues.thunk";
import { setSelectedLeagueId } from "../../redux/slices/matches.slice";
import useIsMobile from "../../hooks/useIsMobile";
const { VITE_APP_SOCKET_URL } = import.meta.env;

import { Sun, Moon, Bell } from 'lucide-react';
import { useTheme } from "../../hooks/useTheme";
import Notifications from "./components/Notifications";


const Header = ({ handleChatMode }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const isMobile = useIsMobile();
  const { siteDetails } = useSelector((state) => state.general);
  const { isLoggedIn, userData } = useSelector((state) => state.auth);
  const { selectedleagueId } = useSelector((state) => state.matches);
  const { leagues } = useSelector((state) => state.leagues);
  const { t } = useTranslation();
  const isLoggingOut = useRef(false);
  const token = getAccessToken();
  const handleNavigation = useCallback(
    (type) => {
      navigate(`/${type}`);
    },
    [navigate]
  );

  const { isDark, toggleTheme } = useTheme();


  const ThemeIcon = isDark ? Sun : Moon;




  useEffect(() => {
    const title = siteDetails?.applicationName || "Stream DFS";
    const favicon = siteDetails?.logo || logo;

    document.title = title;

    const link =
      document.querySelector("link[rel*='icon']") ||
      document.createElement("link");
    link.type = "image/png";
    link.rel = "shortcut icon";
    link.href = favicon;

    if (!document.querySelector("link[rel*='icon']")) {
      document.getElementsByTagName("head")[0].appendChild(link);
    }
  }, [siteDetails?.applicationName, siteDetails?.logo]);




  useEffect(() => {
    if (isLoggedIn) dispatch(getUserInfo());
    dispatch(loadleagues());
    if (!Object.keys(siteDetails || {}).length) dispatch(getSiteDetails());
  }, []);




  useEffect(() => {
    const homepage = location.pathname === "/";
    if (!homepage && !selectedleagueId && leagues?.fantasyLeagues) {
      const firstLeagueId = leagues?.fantasyLeagues?.[0]?.id;
      dispatch(setSelectedLeagueId(firstLeagueId));
    }
  }, [selectedleagueId, leagues, location, dispatch]);




  const handleLogout = useCallback(async () => {
    if (isLoggingOut.current) {
      return;
    }
    isLoggingOut.current = true;

    try {
      const payload = { userId: userData?.id };
      await dispatch(userLogout({ payload, navigate }));
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setTimeout(() => {
        isLoggingOut.current = false;
      }, 1000);
    }
  }, [userData?.id, dispatch, navigate]);




  const handleClick = useCallback(
    (path) => {
      path && navigate(path);
    },
    [navigate]
  );




  const isActivePath = useCallback(
    (path) => {
      if (path === "/" || path === "/board") {
        return location.pathname === "/" || location.pathname === "/board";
      }
      return location.pathname === path;
    },
    [location.pathname]
  );

  const itemsMobile = [
    // { key: "m1", label: "Board", onClick: () => handleClick("/") },
    {
      key: "m2",
      label: "My Lineups",
      onClick: () => handleClick("/my-lineup"),
    },
    {
      key: "m3",
      label: "Promotions",
      onClick: () => handleClick("/promotions"),
    },
    {
      key: "m4",
      label: "Invite Friends",
      onClick: () => handleClick("/invite-friends"),
    },
  ];

  const items = useMemo(() => {
    const baseItems = [
      {
        key: "3",
        label: "My Profile",
        onClick: () => handleClick("/my-profile"),
      },
      {
        key: "2",
        label: "Lineup Transactions",
        onClick: () => handleClick("/lineup-transactions-log"),
      },
      {
        key: "8",
        label: "Transactions",
        onClick: () => handleClick("/transactions-log"),
      },
      {
        key: "4",
        label: "Support",
        onClick: () => handleClick("/support"),
      },
      {
        key: "6",
        label: "Request withdrawal",
        onClick: () => handleClick("/request-withdrawal"),
      },
      {
        key: "7",
        label: "Terms",
        onClick: () => handleClick("/terms-of-service"),
      },
      {
        key: "9",
        label: "Resposible Gaming",
        onClick: () => handleClick("/responsible-gaming"),
      },
      { key: "1", label: "Settings", onClick: () => handleClick("/profile") },
      { key: "5", label: t("profile.logout"), onClick: handleLogout },
    ];

    return isMobile ? [...itemsMobile, ...baseItems] : baseItems;
  }, [handleClick, handleLogout, t, isMobile]);


  const handleChatToggle = () => {
    handleChatMode();
  };
  const handleData = useCallback(
    (data) => {
      try {
        dispatch(updateWalletBalance(data));
      } catch (err) {
        console.log("Error in handling socket event wallet", err);
      }
    },
    [dispatch]
  );



  useSocket(
    `${VITE_APP_SOCKET_URL}${SOCKET_URLS.private}`,
    SOCKET_EVENTS.WALLET,
    handleData,
    null,
    token
  );


  const WalletAmount = useMemo(() => {
    return Array.isArray(userData?.wallets) && userData.wallets.length > 0
      ? userData.wallets[0].amount
      : 0;
  }, [userData?.wallets]);


  const { referralAmount } = useMemo(() => {
    const referralRaw = siteDetails?.referral;
    let referral = {};

    if (typeof referralRaw === "string") {
      try {
        referral = JSON.parse(referralRaw);
      } catch {
        referral = {};
      }
    } else if (typeof referralRaw === "object") {
      referral = referralRaw;
    }

    return { referralAmount: referral?.amount || 0 };
  }, [siteDetails?.referral]);



  return (
    <div className=" sticky top-0 flex items-center  justify-between w-full gap-2 px-11.5 max-md:px-5 max-md:py-2.5 py-4.25 max-2xl:px-7  top-0 !z-[995] backdrop-blur-xs bg-background rounded-b-2xl md:rounded-none   border-b border-border">

      <div className="flex gap-6 lg:gap-14">
        <img
          className={`max-md:w-[6rem] max-md:h-[3.5rem] scale-125 cursor-pointer`}
          src={siteDetails?.logo || '/assets/images/png/FanStream.png'}
          alt="brand"
          width={100}
          height={100}
          fetchPriority="high"
          onClick={() => navigate("/")}
        />
        {isLoggedIn && !isMobile && (
          <div className="flex items-center gap-3 lg:gap-6 ">
            <div className="relative">
              <CustomButton
                onClick={() => handleClick("/")}
                buttonType="textBtn"
                isTransparent
                className="!text-[16px] !font-medium !text-gray-to-white-700 hover:!text-[#35C5CD] transition-colors !px-0 !py-2"
              >
                Board
              </CustomButton>
              {isActivePath("/") && (
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#35C5CD]"></div>
              )}
            </div>

            <div className="relative">
              <CustomButton
                onClick={() => handleClick("/my-lineup")}
                buttonType="textBtn"
                isTransparent
                className="!text-[16px] !font-medium !text-gray-to-white-700 hover:!text-[#35C5CD] transition-colors !px-0 !py-2"
              >
                My Lineups
              </CustomButton>
              {isActivePath("/my-lineup") && (
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#35C5CD]"></div>
              )}
            </div>

            <div className="relative">
              <CustomButton
                onClick={() => handleClick("/promotions")}
                buttonType="textBtn"
                isTransparent
                className="!text-[16px] !font-medium !text-gray-to-white-700 hover:!text-[#35C5CD] transition-colors !px-0 !py-2"
              >
                Promotions
              </CustomButton>
              {isActivePath("/promotions") && (
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#35C5CD]"></div>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-row items-center justify-end gap-4">
        {!isLoggedIn && (
          <>
            <CustomButton
              buttonType="primaryOutline"
              className="!min-w-[5rem] max-md:min-h-9.5 min-md:!min-w-27 rounded-full"
              classChildren="!mx-0"
              onClick={() => handleNavigation("?type=signup")}
            >
              Sign Up
            </CustomButton>
            <CustomButton
              className="!min-w-[5rem] max-md:min-h-9.5 min-md:!min-w-27 rounded-full"
              classChildren="!mx-0"
              buttonType="primary"
              onClick={() => handleNavigation("?type=login")}
            >
              Log In
            </CustomButton>
          </>
        )}
        {isLoggedIn && (
          <div className="flex gap-3 justify-end   items-center w-full">
            {!isMobile && (
              <>
                {" "}
                <CustomButton
                  onClick={() => handleClick("/invite-friends")}
                  className="text-[#35C5CD] !bg-background !border !border-none font-bold text-[16px]"
                >
                  Invite Friends
                </CustomButton>
                <div
                  onClick={() => handleClick("/invite-friends")}
                  className="bg-[#35C5CD] cursor-pointer text-white text-extrabold  p-1 rounded"
                >
                  GET${referralAmount}
                </div>
                <div className="text-[#35C5CD] font-bold text-[16px]">
                  {Number(WalletAmount).toFixed(2)}
                </div>
                <CustomButton
                  // onClick={() => handleClick("/Withdraw")}
                  buttonType="textBtn"
                  isIconOnly
                  isTransparent
                  className="!min-w-[2.50rem] !min-h-[2.50rem] !p-0 !m-0 !border-0 flex items-center justify-center"
                  commonClass="!min-w-[2.5rem] !min-h-[2.5rem] !p-0"
                  classChildren="!m-0 !p-0"
                >
                  <img
                    src={PlusIcon}
                    alt="invite-friend"
                    className="w-[2.5rem] h-[2.5rem] object-contain"
                  />
                </CustomButton>
              </>
            )}



            <Notifications />


            <CustomButton
              buttonType="textBtn"
              isIconOnly
              isTransparent
              className="!min-w-[2.70rem] !min-h-[2.70rem] !p-0 !m-0 !border-0 flex items-center justify-center"
              commonClass="!min-w-[2.75rem] !min-h-[2.75rem] !p-0"
              classChildren="!m-0 !p-0"
              onClick={handleChatToggle}
            >
              <img
                src={NavChatIcon}
                alt="chat"
                className="!w-[2.55rem] !h-[2.5rem] object-contain"
              />
            </CustomButton>




            <div className="flex justify-center items-center ">
              <div className="w-[2.5rem] h-[2.5rem] flex items-center text-[#35C5CD] font-bold justify-center bg-[#E2FDFF] border border-[#35C5CD] rounded-full">
                {GetInitials(userData?.username || "Stream DFS", true)}
              </div>

              <CustomDropdown
                buttonType="textBtn"
                isTransparent
                isIconOnly
                placement="bottom-end"
                className="!min-w-[1.5rem] !min-h-[1.5rem] hover:bg-accent rounded-full"
                commonClass="!min-w-[1.5rem] !min-h-[1.5rem] "
                classContent="min-w-40 bg-card border border-border rounded-md p-1 shadow-xl"
                classDropdownItem="text-gray-to-white-900 px-3 py-2 rounded-md hover:bg-primary/10 data-[selected=true]:bg-primary/10 last:border-t last:border-solid last:border-border"
                label=""
                classBtnArrow="!w-1.5 !h-1.5"
                // dropdownArrowBtn={true}
                isIconOnlyButton={true}
                items={items}
                DropdownWrapperClass="!w-auto"
              />
            </div>



          </div>
        )}
        <CustomButton
          buttonType="textBtn"
          isIconOnly
          isTransparent
          className="!min-w-[2.70rem] !min-h-[2.70rem] !p-0 !m-0 !border-0 flex items-center justify-center rounded-full"
          commonClass="!min-w-[2.75rem] !min-h-[2.75rem] !p-0"
          classChildren="!m-0 !p-0"
          onClick={toggleTheme}
        >

          <ThemeIcon color="#35C5CD" className="!w-[1.7rem] !h-[1.7rem] object-contain" />
        </CustomButton>
      </div>
    </div>
  );
};

export default Header;
