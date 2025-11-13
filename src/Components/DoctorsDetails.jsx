import React, { useContext } from 'react';
import { Link, useLoaderData } from 'react-router';
import { AppContext } from './Context/CreateContext';

const DoctorsDetails = () => {

  const doctor = useLoaderData();
  const { handleAppointmentOfDoctors } = useContext(AppContext);

  const { name, image, speciality, education, workingAt, experience } = doctor;

  return (
    <div className="bg-sky-200 p-5 sm:p-8 md:p-10">
      <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-10">
        
        {/* image div */}
        <div className="w-full md:w-[450px] lg:w-[550px]">
          <img className="rounded-xl w-full h-auto object-cover" src={image} alt={name} />
        </div>

        {/* text div */}
        <div className="space-y-6 md:space-y-10 text-center md:text-left">
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-green-800">
              Name : {name}
            </h1>
          </div>

          <div className="text-lg sm:text-xl md:text-2xl font-semibold space-y-4 sm:space-y-6">
            <h1>Speciality : {speciality}</h1>
            <p>Education : {education}</p>
            <p>Working at : {workingAt}</p>
            <p>Experience : {experience}</p>
          </div>

          <div>
            <Link
              to="/appointments"
              onClick={() => handleAppointmentOfDoctors(doctor)}
              className="btn btn-success text-black px-4 sm:px-5 py-2 sm:text-xl md:text-2xl"
            >
              Book The Doctor
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorsDetails;
