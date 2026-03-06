import Naver from "./Component/Naver"
import Baner from "./Component/Baner/Baner"
import Podect from "./Component/PODECT/podect"
import List from "./Component/PODECT ITEM/list"
import { useEffect, useState } from "react"
import { toast, ToastContainer } from "react-toastify"
function App() {
   
   const[clike,setclike]=useState([])
   const clikehanler=podct=>{
    const newbatton = [...clike,podct]
        setclike(newbatton)
        //  toast ('Alrade pres!')
   }

  return (
   
    <>
     <div>

      <Naver></Naver>
      <Baner></Baner> 
        <div className='md:flex'>
        <Podect
         clikehanler={clikehanler}
        ></Podect>
       <List clike={clike}></List>
    </div>
      
      </div>
      
      
    </>
  )
};

export default App
