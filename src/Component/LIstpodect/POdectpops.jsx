
import PropTypes from 'prop-types'
import { TimerReset } from 'lucide-react';
import { HeartPulse } from 'lucide-react';

const POdectpops = ({ podct,clikehanler }) => {
  const { image, ingredients } = podct;

  return (
    <div>
       <div className="card bg-base-100 w-96 shadow-sm">
  <figure className="px-10 pt-10">
    <img
      src={image}
      alt="pasta"
      className="rounded-xl" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">Chicken Caesar Salad</h2>
    <p>Classic Italian pasta dish with savory meat
sauce.</p>
  </div>
  <div className='ml-4'>
  <h2 className='text-xl'>Ingredients:{ingredients.length} </h2>
     <ul className=''>
       {
        ingredients.map( res =><li>{res}</li> )
       }
       </ul>
       <div className='flex mt-4 gap-4 '>
        <div className='flex'>
          <TimerReset />
          <h1>30 minutes</h1>
        </div>
        <div className='flex'>
          <HeartPulse />
          <h1>
            600 calories
          </h1>
        </div>
       </div>
    <div className="card-actions">
      <button onClick={()=>clikehanler(podct)} className="btn  bg-green-400 rounded-xl">Want to Cook</button>
    </div>
    </div>
  
</div>
    </div>
  );
};

POdectpops.propTypes = {
  podct: PropTypes.object.isRequired
};

export default POdectpops;