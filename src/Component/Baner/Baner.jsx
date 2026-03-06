import React from 'react';

const Baner = () => {
    return (
        <div>
          <div className='py-24'>
           <div
  className="hero min-h-screen"
  style={{
    backgroundImage:
      "url(https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp)",
  }}
>
  <div className="hero-overlay"></div>
  <div className=" hero-content text-neutral-content text-center">
    <div className="max-w-auto">
      <h1 className=" text-5xl font-bold">Discover an exceptional cooking
class tailored for you!
</h1>
      <p className="text-center">
    Learn and Master Basic Programming, Data Structures, Algorithm, OOP, Database and solve 500+ coding
problems to become an exceptionally well world-class Programmer.
      </p>
     <div className=' flex justify-center gap-5 my-6  '>
        <button className="btn bg-green-400 rounded-2xl ">Explore Now</button>
        <button className='btn  rounded-3xl '>Our Feedback</button> 
     </div>
    </div>
  </div>
</div> 
</div>
    <section className='py-20'>
      <div className=' text-center gap-2'>
      <h2 className=' text-4xl text-extabold'>Our Recipes</h2>
      <p>Lorem ipsum dolor sit amet consectetur. Proin et feugiat senectus vulputate netus pharetra rhoncus. Eget
urna volutpat curabitur elementum mauris aenean neque. </p>
</div>
    </section>
        </div>
    );
};

export default Baner;