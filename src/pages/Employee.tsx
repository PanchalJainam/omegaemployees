import React, { useState } from 'react'
import emp1 from "../assets/emp_1.png";
import emp2 from "../assets/emp_2.png";
import emp3 from "../assets/emp_3.png";
import emp4 from "../assets/emp_4.png";
import emp5 from "../assets/emp_5.png";
import emp6 from "../assets/emp_6.png";
import emp7 from "../assets/emp_7.png";
import emp8 from "../assets/emp_8.png";
import download from "../assets/download.svg";
import filter from "../assets/filter.svg";
import plus from "../assets/plus.svg";
import grid from "../assets/grid.svg";
import list from "../assets/list.svg";
import tree from "../assets/tree.svg"

interface Employee {
    id: number;
    name: string;
    role: string;
    image?: string;
}

const employees: Employee[] = [
    { id: 1, name: "Ethan Lee", role: "IT Specialist", image: emp1 },
    { id: 2, name: "Olivia Smith", role: "UI/UX Designer", image: emp2 },
    { id: 3, name: "Noah Johnson", role: "Frontend Developer", image: emp3 },
    { id: 4, name: "Ava Brown", role: "Backend Developer", image: emp4 },
    { id: 5, name: "Liam Wilson", role: "DevOps Engineer", image: emp5 },
    { id: 6, name: "Sophia Taylor", role: "Project Manager", image: emp6 },
    { id: 7, name: "James Anderson", role: "QA Engineer", image: emp7 },
    { id: 8, name: "Isabella Thomas", role: "HR Manager", image: emp8 },
];

const Employee = () => {

    const [view, setView] = useState<"grid" | "list">("grid");
    const [searchTerm, setSearchTerm] = useState("");

    const filteredEmployees = employees.filter((emp) =>
        emp.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className='bg-[#FFFFFF] p-6 rounded-3xl relative overflow-hidden'>

            <div className='flex lg:flex-row flex-col justify-between items-center'>
                <div className='px-2 py-2 border border-[#E5E5E4] rounded-full flex items-center gap-5'>
                    <i className="fa-brands fa-sistrix"></i>
                    <input
                        type="text"
                        placeholder='Search by Employee Name'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className='w-52 lg:w-64 outline-none'
                    />
                </div>

                <div className='flex justify-between items-center gap-2 mt-4 lg:mt-0'>

                    <div className='p-2 rounded-xl border border-[#E5E5E4]'>
                        <img src={download} alt="download" className='w-5 h-5' />
                    </div>

                    <div className='p-2 rounded-xl border border-[#E5E5E4]'>
                        <img src={filter} alt="filter" className='w-5 h-5' />
                    </div>

                    <div className='p-2 rounded-xl bg-[#3D3936]'>
                        <img src={plus} alt="plus" className='w-5 h-5' />
                    </div>

                    <div className='flex items-center gap-2 p-1 border border-[#E5E5E4] rounded-xl'>

                        <div
                            onClick={() => setView("grid")}
                            className={`p-2 rounded-xl cursor-pointer ${view === "grid"
                                ? "bg-[#3D3936]"
                                : "border border-[#E5E5E4] bg-[#3D3936]"
                                }`}
                        >
                            <img src={grid} alt="grid" className="w-5 h-5" />
                        </div>

                        <div
                            onClick={() => setView("list")}
                            className={`p-2 rounded-xl cursor-pointer ${view === "list"
                                ? "bg-[#676563]"
                                : "border border-[#E5E5E4]"
                                }`}
                        >
                            <img src={list} alt="list" className="w-5 h-5" />
                        </div>

                        <div className='p-2 rounded-xl border border-[#E5E5E4]'>
                            <img src={tree} alt="tree" className='w-5 h-5' />
                        </div>

                    </div>
                </div>
            </div>

            <div
                className={`my-5 overflow-x-auto h-[75vh] py-10 ${view === "grid"
                    ? "grid md:grid-cols-4 gap-6"
                    : "flex flex-col gap-4"
                    }`}
            >
                {filteredEmployees.length === 0 ? (
                    <p className="text-center col-span-4 text-gray-400">
                        No employee found
                    </p>
                ) : (
                    filteredEmployees.map((emp) => (
                        <div
                            key={emp.id}
                            className={`border border-[#E5E5E4] rounded-3xl p-6 ${view === "grid"
                                ? "flex flex-col text-center gap-5 h-fit"
                                : "flex items-center gap-6"
                                }`}
                        >
                            <img
                                src={emp.image}
                                alt={emp.name}
                                className={`${view === "grid"
                                    ? "w-32 h-32 mx-auto"
                                    : "w-16 h-16"
                                    }`}
                            />

                            <div className={view === "grid" ? "" : "text-left"}>
                                <h2 className="font-semibold text-[#3D3936]">
                                    {emp.name}
                                </h2>
                                <span className="text-[#947550]">
                                    {emp.role}
                                </span>
                            </div>

                            {view === "grid" && (
                                <div className="flex justify-center space-x-1">
                                    <div className="w-2 h-2 rounded-full bg-[#FFC83E]"></div>
                                    <div className="w-2 h-2 rounded-full bg-[#70D32E]"></div>
                                    <div className="w-2 h-2 rounded-full bg-[#6194EC]"></div>
                                    <div className="w-2 h-2 rounded-full bg-[#FB8C3D]"></div>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>

            <div className='absolute flex w-full left-0 bottom-0 p-4 bg-[#FFFFFF] items-center lg:gap-10 gap-1'>
                <div className='flex items-center space-x-3'>
                    <h2 className='text-sm lg:text-base text-nowrap'>Rows per page:</h2>
                    <select className='border border-[#E5E5E4] rounded-md px-2 py-2 outline-none'>
                        <option value="100">100</option>
                        <option value="200">200</option>
                    </select>
                </div>

                <div className='flex items-center gap-1.5 text-sm lg:text-base text-nowrap'>
                    <span>1-100</span>
                    <span>of</span>
                    <span>500</span>
                </div>

                <div className='text-sm lg:text-base flex'>
                    <i className="fa-solid fa-angle-left opacity-30"></i>
                    <i className="fa-solid fa-angle-right"></i>
                </div>
            </div>

        </div>
    )
}

export default Employee