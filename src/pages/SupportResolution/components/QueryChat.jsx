import { useState, useRef, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    MoreVertical,
} from "lucide-react";
import { CustomBadge } from "../../../components/common/CustomBadge/CustomBadge";

import { useDispatch, useSelector } from "react-redux";
import { getSupportQueryDetailsThunk } from "../../../redux/thunk/auth.thunk";
import moment from "moment";
import ChatList from "./ChatList";
import MessageInput from "./MessageInput";
import useSocket from "../../../socket/hooks/useMySocket";
import { SOCKET_EVENTS, SOCKET_URLS } from "../../../socket/config";
import { getAccessToken } from "../../../network/storageUtils";
import { appendMessages } from "../../../redux/slices/auth.slice";

const { VITE_APP_SOCKET_URL } = import.meta.env;




const statusStyles = {
    active: "bg-primary/15 text-primary border-primary/30",
    reopened: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
    resolved: "bg-muted text-muted-foreground border-border",
};


const QueryChat = () => {

    const { queryId: id } = useParams();
    const dispatch = useDispatch();
    const { queryDetailsData } = useSelector(state => state.auth);

    const token = getAccessToken();




    useEffect(() => {
        if (id) dispatch(getSupportQueryDetailsThunk({ threadId: id }))
    }, [id, dispatch])

    const navigate = useNavigate();



    const queryInfo = {
        id: id || "1",
        subject: queryDetailsData?.mainThread?.subject,
        status: queryDetailsData?.mainThread?.status,
        date: queryDetailsData?.mainThread?.createdAt,
    };



    // {
    //     "threadMessage": {
    //         "userRead": false,
    //         "id": "78",
    //         "userId": "181",
    //         "threadId": "14",
    //         "adminId": "1",
    //         "content": "hiii",
    //         "adminRead": true,
    //         "updatedAt": "2026-03-05T05:22:00.005Z",
    //         "createdAt": "2026-03-05T05:22:00.005Z",
    //         "filePath": "https://stream-dfs-dev-storage.s3.ap-south-1.amazonaws.com/assets/query/14-1772688120009.png",
    //         "adminUserName": "gsgaming"
    //     },
    //     "adminUserName": "gsgaming"
    // }


    // {
    //     "id": "15",
    //         "userId": "181",
    //             "adminId": null,
    //                 "threadId": "14",
    //                     "content": "Holla",
    //                         "adminRead": true,
    //                             "userRead": true,
    //                                 "createdAt": "2026-03-03T07:50:21.987Z",
    //                                     "updatedAt": "2026-03-05T05:20:46.198Z",
    //                                         "threadAttachements": [],
    //                                             "adminUser": null,
    //                                                 "user": {
    //         "username": "UserFirst"
    //     }
    // },


    const handleData = (data) => {

        const payload = {
            ...data?.threadMessage,
            threadAttachements: data?.threadMessage?.filePath ? [
                {
                    filePath: data?.threadMessage?.filePath,
                },
            ] : [],
            adminUser: {
                username: data?.adminUserName
            },
        }
        dispatch(appendMessages(payload))
    }

    useSocket(
        `${VITE_APP_SOCKET_URL}${SOCKET_URLS.private}`,
        SOCKET_EVENTS.DISPUTE,
        handleData,
        null,
        token
    );



    return (
        <div className="flex flex-col h-full bg-background">

            <header className="flex items-center gap-4 border-b border-border px-6 py-4">
                <button
                    onClick={() => navigate('/support')}
                    className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                    <ArrowLeft className="h-5 w-5" />
                </button>

                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                        <h1 className="font-display text-xl font-semibold text-foreground">
                            {queryInfo.subject}
                        </h1>
                        {queryInfo?.status && <CustomBadge
                            variant="rounded-full"
                            className={`capitalize text-sm p-0 ${statusStyles[queryInfo.status]
                                }`}
                            value={(queryInfo.status ?? '-').toUpperCase()}
                        />}
                    </div>
                    {queryInfo?.id && <p className="mt-0.5 text-xs text-muted-foreground">
                        Query #{queryInfo.id} · {moment(queryInfo.date).format('DD MMM YYYY, hh:mm A')}
                    </p>}
                </div>

                        
            </header>

            <ChatList />

            <MessageInput />


        </div>
    );
};

export default QueryChat;