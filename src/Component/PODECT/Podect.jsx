import React, { useEffect, useState } from 'react';
import POdectpops from '../LIstpodect/POdectpops';


const Podect = ({clikehanler}) => {
    const[podects,setpodects]=useState([])
    useEffect(()=>{
      fetch('Poject.json')
      .then(res=>res.json())
      .then(data=>setpodects(data))
    },[]


)
    return (
        <div className='md:w-4/3'>
            
            <div className='grid  gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-2'>
                
                {
                    podects.map((item,idex)=><POdectpops
                     key={idex}
                    clikehanler={clikehanler}
                     podct={item} ></POdectpops>)
                }
            </div>
        </div>
    );
};

export default Podect;