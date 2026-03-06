import React from 'react';

const Naver = () => {
    return (
        <div>
           <div className="navbar bg-base-100 rounded-sm">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">Recipe Calories</a>
  </div>
  <div >
    <ul className='flex gap-8'>
    <li>Home</li>
    <li>Recipes</li>
    <li>About</li>
    <li>Search</li>
    </ul>
  </div>
  <div className="flex gap-4">
    <input type="text" placeholder="Search" className="ml-80 input input-bordered rounded-2xl  w-24 md:w-auto" />
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
        </div>
      </div>
      
    </div>
  </div>
</div>
        </div>
    );
};

export default Naver;