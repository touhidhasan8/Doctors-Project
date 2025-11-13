import React, { useContext, useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import DoctorCard from './DoctorCard';
import { AppContext } from './Context/CreateContext';
import LoadingPage from './LoadingPage';

const Doctors = () => {
  const data = useLoaderData();
  const [doctors, setDoctors] = useState(data);
  const { loading, setLoading } = useContext(AppContext);

  useEffect(() => {
    setDoctors(data);
    setLoading(false);
  }, [data, setLoading]);

  const handleSearchDoctors = (e) => {
    e.preventDefault();
    const searchKeywords = e.target.search.value;
    if (searchKeywords) {
      const searchResult = data.filter((d) =>
        d.name.toLowerCase().includes(searchKeywords.toLowerCase())
      );
      setDoctors(searchResult);
    } else {
      setDoctors(data);
    }
  };

  if (loading) {
    return <LoadingPage />;
  }

  return (
    <div className="px-4 sm:px-8 md:px-12">
      {/* Title Section */}
      <div className="text-center my-10 sm:my-16 space-y-3 sm:space-y-5">
        <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl text-green-500">
          Here are our all Doctors
        </h1>
        <h1 className="font-semibold text-xl sm:text-2xl md:text-3xl">
          Doctors : {data.length}
        </h1>
      </div>

      {/* Search Form */}
      <div className="w-full mb-8 sm:mb-10">
        <form
          onSubmit={handleSearchDoctors}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6"
        >
          <input
            className="outline outline-green-600 px-4 py-2 sm:py-3 w-full sm:w-[60%] md:w-[50%] rounded-xl"
            type="search"
            name="search"
            placeholder="Search doctors by name..."
          />
          <button className="btn btn-outline btn-success text-lg sm:text-xl px-6">
            Search
          </button>
        </form>
      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 justify-items-center mb-10 sm:mb-16 ">
        {doctors?.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </div>
  );
};

export default Doctors;
