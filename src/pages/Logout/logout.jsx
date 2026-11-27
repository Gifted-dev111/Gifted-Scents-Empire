import React from 'react'
import { Link } from 'react-router-dom'

const Logout = () => {
    return (
        <div className="rounded-[14px] border border-[#E5E7EB] bg-[#FFFFFF] p-[28px]">
            <h1 className="text-[24px] font-[700] text-[#1A1F2C]">You have been logged out</h1>
            <p className="mt-[8px] text-[13px] text-[#6B7280]">
                Thank you for using Gifted Scents Empire.
            </p>
            <Link
                to="/"
                className="mt-[20px] inline-flex rounded-[10px] bg-[#D4AF37] px-[16px] py-[10px] text-[12px] font-[700] text-[#1A1F2C] hover:bg-[#C59B27]"
            >
                Back to Dashboard
            </Link>
        </div>
    );
};

export default Logout;
