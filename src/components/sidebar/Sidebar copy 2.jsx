import React from 'react'
import NavSection from './NavBar'
import SwordIcn from '../../assets/icons/components/SwordIcn'
import CupIcn from '../../assets/icons/components/CupIcn'
import DiamomdIcn from '../../assets/icons/components/DiamomdIcn'
import BarStarIcn from '../../assets/icons/components/BarStarIcn'
import UserIcn from '../../assets/icons/components/UserIcn'
import GearIcn from '../../assets/icons/components/GearIcn'
import SignOut from '../../assets/icons/components/SignOut'

const GamesNavItems = [
    {
        label: 'Tournaments',
        icon: <SwordIcn className="w-5 h-5" />,
        href: '/tournaments',
        active: true,
    },
    {
        label: 'My tournaments',
        icon: <CupIcn className="w-5 h-5" />,
        href: '/my-tournaments',
        active: false,
    },
    {
        label: 'Jackpot',
        icon: <DiamomdIcn className="w-5 h-5" />,
        href: '/jackpot',
        active: false,
    },
    {
        label: 'Leaderboard',
        icon: <BarStarIcn className="w-5 h-5" />,
        href: '/leaderboard',
        active: false,
    },
]

const AccountNavItems = [
    {
        label: 'Profile',
        icon: <UserIcn className="w-5 h-5" />,
        href: '/profile',
        active: false,
    },
    {
        label: 'Settings',
        icon: <GearIcn className="w-5 h-5" />,
        href: '/settings',
        active: false,
    },
    {
        label: 'Logout',
        icon: <SignOut className="w-5 h-5" />,
        href: '/logout',
        active: false,
    },
]

const Sidebar = ({ visible = false, onClose }) => {
    return (
        <div className={`
            fixed top-[calc(var(--headerHeight)_+_1.25rem)] 
            left-15 max-w-[var(--sideNavBarWidthExpand)] w-full 
            h-[calc(100dvh_-_var(--headerHeight)_-_5.2rem)] 
            text-white rounded-xl overflow-hidden py-3.5 
            overflow-y-auto sidebarBgGradient  transition-transform duration-300
            ${visible ? 'max-md:translate-x-0  max-md:left-0' : 'max-md:-translate-x-full max-md:left-0'} 

            max-md:top-0 max-md:h-full max-md:w-64 max-md:rounded-none 
            max-md:z-[999] max-md:shadow-lg 
            max-md:overflow-y-auto max-md:py-5 max-md:px-4
            max-md:!bg-Gunmetal
            max-md:!p-1
        `}>
            {/* Mobile close button */}
            <div className="flex justify-end p-4 md:hidden">
                <button onClick={onClose} className="text-white text-2xl">×</button>
            </div>

            <NavSection title="Games" className={`transition-all duration-1000 ease-in-out
            ${visible ? 'max-md:translate-x-0  max-md:left-0' : 'max-md:-translate-x-full max-md:left-0'} `} items={GamesNavItems} />
            <NavSection title="Account" className={`transition-all duration-1000 ease-in-out
            ${visible ? 'max-md:translate-x-0  max-md:left-0' : 'max-md:-translate-x-full max-md:left-0'} `} items={AccountNavItems} />
        </div>
    )
}

export default Sidebar
