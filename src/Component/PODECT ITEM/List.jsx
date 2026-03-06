import Cook from "./Cook/Cook";
import PropTypes from "prop-types";


const List = ({clike}) => {
    return (
        <div className='md:w-4/3'>
            <div className='bg-amber-50 p-6 ml-10 text-center rounded-xl border border-2xl'>
                <h2 className='text-centr  text-4xl '>Want to cook:{clike.length}</h2>
                
                   <div className="flex text-center  font-bold py-8 ml-5 mb-4 gap-10">
                        <h2 className='ml-5'>Name</h2>
                        <h2 className='ml-5'>Time</h2>
                        <h2 className='ml-5'>Calories</h2>
                    </div> 
                    {
                      clike.map(po=><Cook cook={po} ></Cook>)  
                    }
                    <div className="flex ml-5 mb-4 justify-end">
               <button className=' btn ml-10 bg-green-400 rounded-xl '>Preparing</button>
            </div>
            </div>
        </div>
    );
};
List.proptypes={
    clike:PropTypes.array
}
export default List;