import React, { useState } from 'react'
import logo from "../assets/logo.png";
import setting from "../assets/setting.svg"

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState<boolean>(true)
    const [active, setActive] = useState("People");

    const handleMenu = () => {
        setIsOpen(!isOpen);
    }

    return (
        <div
            className={`
            bg-[#3D3936]
            h-full
            rounded-[20px]
            transition-all duration-300 ease-in-out
            ${isOpen ? "w-64" : "w-20"}
            `}
        >
            <div className='px-4 py-8 h-full flex flex-col'>
                <div className='flex justify-between items-center'>
                    <img
                        src={logo}
                        className={`
                            transition-all duration-300
                            ${isOpen ? "w-28 opacity-100" : "w-0 opacity-0"}
                        `}
                        alt="logo"
                    />

                    <i
                        className={`
                            fa-solid fa-angles-left
                            text-white cursor-pointer
                            transition-transform duration-300
                            ${!isOpen ? "rotate-180 mx-auto" : ""}
                        `}
                        onClick={handleMenu}
                    ></i>
                </div>

                <ul className='flex flex-col gap-2 py-10 flex-1'>
                    {[
                        { icon: "fa-house", label: "Home" },
                        { icon: "fa-user", label: "My Info" },
                        { icon: "fa-user-group", label: "People" },
                        { icon: "fa-users", label: "Team Management" },
                        { icon: "fa-clipboard", label: "Project Setup" },
                        { icon: "fa-user-plus", label: "Recruitment" },
                        { icon: "fa-chart-pie", label: "Reports" },
                    ].map((item, index) => {

                        const isActive = active === item.label;

                        return (
                            <li
                                key={index}
                                onClick={() => setActive(item.label)}
                                className={`
                    relative
                    flex items-center gap-3
                    cursor-pointer py-2 px-3 rounded-xl
                    transition-all duration-200
                    ${!isOpen && "justify-center"}
                    ${isActive
                                        ? "bg-white text-[#947550] opacity-100"
                                        : "text-white opacity-70 hover:bg-white hover:text-[#947550] hover:opacity-100"
                                    }
                `}
                            >
                                {isActive && (
                                    <div className="absolute -left-4 top-1 h-[80%] w-1 bg-white rounded-r-md"></div>
                                )}

                                <i className={`fa-solid ${item.icon}`}></i>
                                {isOpen && <span>{item.label}</span>}
                            </li>
                        );
                    })}
                </ul>

                <div
                    className={`
                        flex items-center gap-3
                        text-white opacity-70
                        
                        transition-all duration-200
                        border border-[#E5E5E4]
                        cursor-pointer py-2 px-3 rounded-xl
                        ${!isOpen && "justify-center"}
                    `}
                >
                    <img src={setting} alt="setting" className="w-5 h-5 " />
                    {isOpen && <span>Settings</span>}
                </div>

            </div>
        </div>
    )
}

export default Sidebar