import React from 'react';

const DoctorsList = ({ doctorListData }) => {
    console.log(doctorListData)
    const {name, education , image , fees,experience }=doctorListData
    return (
      <div>
        <div className="card bg-base-100 w-[290px] mt-10 hover:scale-105 transition duration-300 shadow-sm border">
          <div className="card-body">
            <h2 className="card-title">{name}</h2>
            <h2 className="card-title">Fees :{fees}</h2>
            <h2 className="card-title">Experience :{experience}</h2>
            <p>{education}</p>
          </div>
          <figure>
            <img src={image} alt="" />
          </figure>
        </div>
      </div>
    );
};

export default DoctorsList;