import React,{useEffect, useState} from 'react'
import axios from 'axios'
import Card from './component/Card'
import Button from './component/Button';


const App = () => {

  const [userData,setUserdata] = useState([]);

  const [index, setIndex] = useState(1)

  const getData=async()=>{
    const response=await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
    setUserdata(response.data);
    console.log(response)
  }

  useEffect(function(){
    getData()
  },[index])
  
  let printUserdata=<h3 className='text-gray-300 text-bold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>Loading....</h3>

  if(userData.length>0){
    printUserdata=userData.map(function(elem,idx){

      return <div key={idx}>
        <Card elem={elem}/>
        </div>
    })
  }


  return (
    <div>
      <Button
      index={index}
      setIndex={setIndex}
      setUserdata={setUserdata}
      printUserdata={printUserdata}/>
    </div>
  )
}

export default App
