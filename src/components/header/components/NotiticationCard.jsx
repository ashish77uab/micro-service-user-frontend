import moment from 'moment';
import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { deleteNotificationThunk, readNotificationThunk } from '../../../redux/thunk/auth.thunk';
import { DeleteIcon, Trash } from 'lucide-react';

const NotificationCard = ({ data }) => {

    const dispatch = useDispatch();
    const [expanded, setExpanded] = useState(false);

    const { description, title, createdAt, image, userNotifications, id } = data ?? {};

    const shouldTruncate = description.length > 120;
    const displayText = expanded || !shouldTruncate ? description?.EN : description?.EN.slice(0, 120) + "…";




    const handleNotificationRead = () => {
        dispatch(readNotificationThunk({ notificationId: id }))
    }


    const handleNotificationDelete = (e) => {

        e.stopPropagation();
        dispatch(deleteNotificationThunk({ notificationId: id }))
    }



    const isRead = userNotifications?.[0]?.isRead;

    return (
        <button onClick={handleNotificationRead} className={`group w-full text-left relative max-w-md rounded-xl border border-border ${!isRead && 'notification-card'} p-4 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5`}>
            <div className="flex gap-4 mb-[1.5rem]">
                <div className="h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-secondary">
                    <img
                        src={image ?? '/assets/images/png/FanStream.png'}
                        alt={title?.EN}
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                </div>

                <div className="flex flex-1 flex-col gap-1.5 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base font-semibold leading-snug text-card-foreground">
                            {title?.EN}
                        </h3>
                        <span className="flex-shrink-0 text-sm text-muted-foreground whitespace-nowrap pt-0.5">
                            {moment(createdAt).format('MMM DD, YYYY')}
                        </span>
                    </div>

                    <p className="text-sm sm:text-md leading-relaxed text-muted-foreground">
                        {displayText}
                    </p>

                    {shouldTruncate && (
                        <button
                            onClick={() => setExpanded(!expanded)}
                            className="self-start text-xs font-medium text-primary hover:text-primary/80 transition-colors mt-0.5"
                        >
                            {expanded ? "Show less" : "Show more"}
                        </button>
                    )}
                </div>
            </div>


            <button onClick={handleNotificationDelete} className='absolute bottom-4 right-4 cursor-pointer'><Trash size={20} /></button>
        </button>
    );
};


export default NotificationCard