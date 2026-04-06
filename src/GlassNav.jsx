import React from 'react';
import { refractive } from "@hashintel/refractive";
import { Apple, ArrowBigDown, ChevronUp, House, Scale } from 'lucide-react';
const RefractiveButton = refractive('a');
const GlassNav = () => {
    return (
        <div className='w-11/12 px-2 lg:px-0 sticky bottom-[5%] mx-auto flex justify-between z-0'>
            <div className="">
                <refractive.div
                    className="cursor-pointer rounded-2xl w-fit lg:min-w-150 flex justify-center lg:justify-around items-center shadow-[0_8px_32px_rgba(0,0,0,0.2)] border-[1.5px_solid_#f0f0f0] overflow-hidden"
                    
                    refraction={{
                        radius: 22,
                        blur: 0,
                        bezelWidth: 15,
                    }}
                >
                    <div className="absolute inset-0 glass z-0" />


                    <div className='text-black p-3 pl-5 z-10'>
                        <House />
                    </div>
                    <div className='text-black p-3 px-4 z-10'>
                        <ArrowBigDown />
                    </div>
                    <div className='text-black p-3 px-4 z-10'>
                        <Apple />
                    </div>

                </refractive.div>
            </div>

            <RefractiveButton
                href="#nav"
                refraction={{
                    radius: 30,
                    blur: 0,
                    bezelWidth: 15,
                    specularOpacity: 0,
                    specularAngle: 132,
                }}
                style={{
                    cursor: "pointer",
                    padding: "12px 12px",
                    border: "1.5px solid #f0f0f0",
                    boxShadow: " 0 8px 32px rgba(0, 0, 0, 0.2)",
                }}
                className="flex items-center justify-center overflow-clip"
            >
                <div className="absolute inset-0 glass z-0" />
                <span className='text-black z-10'>
                    <ChevronUp />
                </span>
            </RefractiveButton>
        </div>
    );
};

export default GlassNav;