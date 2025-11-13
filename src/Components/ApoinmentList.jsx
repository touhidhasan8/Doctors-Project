import React from 'react';

const ApoinmentList = ({appoin}) => {
    const { image , name, fees , experience}=appoin
    return (
        <div className='flex justify-center items-center mt-10 gap-10'>
            <div>
                <img className='w-[120px] rounded-2xl' src={image} alt="doctor image " />
            </div>
            <div> 
                <h1 className='text-3xl font-bold'> Name :{name} </h1>
                <h1 className='text-xl font-bold'>Fees : {fees} </h1>
                <h1 className='text-xl font-bold'> Experience : {experience} </h1>
             </div>
        </div>
    );
};

export default ApoinmentList;