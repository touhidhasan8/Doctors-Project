import React from 'react';
import { AppContext } from './Context/CreateContext';
import { Link } from 'react-router';

const DoctorCard = ({ doctor }) => {

    const {id, name, image, speciality, education, workingAt, experience} = doctor;

    return (
        <div className='shadow-2xl p-5 rounded-2xl hover:scale-105 transition duration-300'>
            <div className="card bg-base-100 ">
                <figure>
                    <img className='flex object-cover h-96'
                        src={image}
                        alt={`${name}'s image`} />
                </figure>
                <div className="card-body">
                <div className="btn btn-outline btn-info w-[100px]">{experience}</div>
                </div>
                    <h2 className="text-xl font-bold text-green-700">{name}</h2>
                    <div className='font-bold text-md'>
                        <p>Speciality : {speciality}</p>
                        <p>Education : {education}</p>
                        <p>Workin At : {workingAt}</p>
                    </div>
                <div>
                <Link className='btn btn-primary mt-5' to={`/doctors-details/${id}`}>Show Details</Link>
            </div>
            </div>
        </div>
    );
};

export default DoctorCard;