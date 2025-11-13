import React from 'react';
import { useLoaderData } from 'react-router';
import DoctorsList from './DoctorsList';

const Home = () => {
    const doctorList = useLoaderData()
   
    return (
        <div className='grid grid-cols-3 justify-items-center'>
           {
            doctorList.map((doctorListData)=><DoctorsList key={doctorListData.id} doctorListData={doctorListData}></DoctorsList>)
           }
        </div>
    );
};

export default Home;