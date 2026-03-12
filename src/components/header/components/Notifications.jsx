import {
    Badge,
    Button,
    useDisclosure,
} from "@heroui/react";
import { Bell, CircleX } from "lucide-react";
import CustomButton from "../../common/CustomButton/CustomButton";
import CustomDrawer from "../../common/CustomDrawer/CustomDrawer";
import NotificationHeader from "./NotificationHeader";
import { useDispatch, useSelector } from "react-redux";
import { memo, useEffect, useState } from "react";
import { getUserNotifications } from "../../../redux/thunk/auth.thunk";
import NotiticationsBody from "./NotiticationsBody";
import useSocket from "../../../socket/hooks/useMySocket";
import { SOCKET_EVENTS, SOCKET_URLS } from "../../../socket/config";
import { getAccessToken } from "../../../network/storageUtils";
import { prependNotification } from "../../../redux/slices/auth.slice";


const { VITE_APP_SOCKET_URL } = import.meta.env;



function Notifications() {
    const { isOpen, onOpen, onOpenChange } = useDisclosure();


    const { notifications,
        notificationsLoading, } = useSelector(state => state.auth);


    const [currentPage, setCurrentPage] = useState(1);
    const token = getAccessToken();


    const dispatch = useDispatch();


    const handleNotitication = (data) => {
        dispatch(prependNotification(data));
    };


    useSocket(
        `${VITE_APP_SOCKET_URL}${SOCKET_URLS.private}`,
        SOCKET_EVENTS.NOTIFICATIONS,
        handleNotitication,
        null,
        token
    );

    useSocket(
        `${VITE_APP_SOCKET_URL}${SOCKET_URLS.public}`,
        SOCKET_EVENTS.NOTIFICATIONS,
        handleNotitication,
        null,
        token
    );

    const handleScroll = (e) => {

        const { scrollTop, scrollHeight, clientHeight } = e.target;

        console.log(scrollHeight - scrollTop <= clientHeight + 50,
            !notificationsLoading,
            notifications?.totalpages > currentPage, notifications?.totalPages, currentPage, 'scrolled');


        if (
            scrollHeight - scrollTop <= clientHeight + 50 &&
            !notificationsLoading &&
            notifications?.totalPages > currentPage
        ) {
            const nextPage = currentPage + 1;
            setCurrentPage(nextPage);
            dispatch(getUserNotifications({ page: nextPage, perPage: 10 }));
        }
    };



    useEffect(() => {
        dispatch(getUserNotifications({
            perPage: 10,
            page: currentPage,
        }));
    }, [])




    const unreadMessages = notifications?.notification?.filter(({ userNotifications }) => !userNotifications?.[0]?.isRead)


    return (
        <>
            <CustomButton
                buttonType="textBtn"
                isIconOnly
                isTransparent
                className="!min-w-[2.70rem] !min-h-[2.70rem] relative !p-0 !m-0 !border-0 flex items-center justify-center"
                commonClass="!min-w-[2.75rem] !min-h-[2.75rem] !p-0"
                classChildren="!m-0 !p-0"
                onClick={onOpen}
            >
                <div className="w-[2.5rem] h-[2.5rem]  flex items-center text-[#35C5CD] font-bold justify-center bg-[#E2FDFF] border border-[#35C5CD] rounded-full">

                    <Bell fill="#35C5CD" />

                    {unreadMessages?.length > 0 && <div className="absolute top-0 right-0 h-5 w-5 flex justify-center items-center rounded-full text-xs bg-red-500 text-white font-bold">{unreadMessages?.length}</div>}
                </div>
            </CustomButton>


            <CustomDrawer isOpen={isOpen} bodyClass='overflow-none' onOpenChange={onOpenChange}
                customCloseArrow={(onClose) => (
                    <Button
                        isIconOnly
                        variant="light"
                        onPress={onClose}
                        className="absolute left-4"
                    >
                        <CircleX size={25} color="white" />
                    </Button>
                )}



                headerContent={<NotificationHeader />}


                bodyContent={
                    <>
                        <div className="flex justify-between text-sm font-semibold px-1">
                            <p>{unreadMessages?.length} Unread</p>
                            {/* <button className="bg-none hover:underline cursor-pointer">Mark all as read</button> */}
                        </div>
                        <div className="h-[80] overflow-y-auto flex flex-col gap-3" onScroll={handleScroll}>
                            <NotiticationsBody />
                        </div>
                    </>
                }

                // footerContent={(onClose) => (
                //     <CustomButton
                //         buttonType="primary"
                //         className='w-full'
                //         onClick={onClose}
                //     >
                //         Clear Notifications
                //     </CustomButton>
                // )}

            />






        </>
    );
}



export default memo(Notifications);