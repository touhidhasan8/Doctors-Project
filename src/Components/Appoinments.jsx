import React, { useContext } from 'react';
import { AppContext } from './Context/CreateContext';
import ApoinmentList from './ApoinmentList';

const Appoinments = () => {
    const { appoinments } = useContext(AppContext);

    return (
        <div>
            <ul>
                {
                    appoinments.map((appoin) => <ApoinmentList appoin={appoin} ></ApoinmentList>)
                }
            </ul>
        </div>
    );
};

export default Appoinments;