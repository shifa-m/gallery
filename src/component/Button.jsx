import React from 'react'

const Button = (props) => {
  return (
    <div>
      <div  className='bg-black text-white overflow-hidden h-screen  p-4 '>
  {/* <button onClick={getData} className='bg-green-500 active:scale-95 mb-3 px-5 py-2 rounded'>Get data</button> */}
  <h1 className='fixed text-2xlm bg-red-400 w-4'>{props.index}</h1>
  <div className='flex h-[82%]  flex-wrap gap-4 py-2'>
    {props.printUserdata}

  </div>

  <div className='flex justify-center items-center p-4 gap-6'>
    <button style={{opacity:props.index==1 ? 0.5 :1}} className='bg-amber-400 text-sm cursor-pointer actice:scale-95 text-black rounded px-4 py-2 font-semibold'
    onClick={()=>{
      if(props.index>1){
       
props.setIndex(props.index-1) 
 props.setUserdata([])
      }
      
    }}>Prev</button>

    <h4>Page {props.index}</h4>
    <button  className='bg-amber-400 text-black text-sm cursor-pointer actice:scale-95 rounded px-4 py-2 font-semibold'
    onClick={()=>{
      props.setUserdata([])
      props.setIndex(props.index+1)
    }}>Next</button>
  </div>
    </div>
    </div>
  )
}

export default Button
