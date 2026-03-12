import React from 'react'
import { useSelector } from 'react-redux'
import NotificationCard from './NotiticationCard';
import CustomLoadingIndicator from '../../common/CustomLoadingIndicator/CustomLoadingIndicator';
import NoDataFound from '../../common/NoDataFound/NoDataFound';

const NotiticationsBody = () => {

    const { notifications,
        notificationsLoading, } = useSelector(state => state.auth);



    const temp = notifications?.notification ?? [];

    return (
        <>
            {temp.length > 0 && temp?.map((item) => <NotificationCard data={item} />)}
            {notificationsLoading && <CustomLoadingIndicator />}
            {(temp?.length === 0 && !notificationsLoading) && <div className='h-full w-full flex justify-center items-center text-foreground'>There are no new notifications</div>}
        </>
    )
}

export default NotiticationsBody