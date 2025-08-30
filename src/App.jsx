import { useState } from 'react';


import bee1 from './assets/images/bee1.jpg';
import bee2 from './assets/images/bee2.jpg';
import bee3 from './assets/images/bee3.jpg';
import bee4 from './assets/images/bee4.jpg';
import bee5 from './assets/images/bee5.jpg';
import bee6 from './assets/images/bee6.jpg';

const Images = [bee1, bee2, bee3, bee4, bee5, bee6]



const App = () => {
  const [imageIndx, setImageIdx] = useState(2)

  return(
    <div className='flex flex-col bg-slate-700 h-screen'>
      <div className='text-center text-cyan-400 text-2xl'>BEE {imageIndx + 1}</div>
      <div className='flex justify-center items-center'>
        <button className='bg-orange-400 rounded-full w-8 h-8 text-orange-100'
        onClick={() => {
          if(imageIndx > 0){
            setImageIdx(imageIndx - 1);
          } 
        }}
        ><i className="fa-solid fa-chevron-left"></i></button>
        <img className='m-8 rounded-lg w-[200px] h-[300px] object-cover'
         src={Images[imageIndx]} alt="beauty" />
        <button className='bg-orange-400 rounded-full w-8 h-8 text-orange-100'
        onClick={() => {
          if(imageIndx < Images.length - 1){
            setImageIdx(imageIndx + 1);
          } 
        }}
        ><i className="fa-solid fa-chevron-right"></i></button>
    </div>
    </div>
    
  )
}

export default App;