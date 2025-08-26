import React from 'react'
import {useDispatch,useSelector} from 'react-redux'
import { decreaseCount, increaseCount, resetCount } from './redux/user.slice'

function App() {
const dispatch = useDispatch()
  const result = useSelector((state)=> state.counter.count)
  console.log(result)

function inc(a) {
  dispatch(increaseCount(a))
}

function res(b){
  
  dispatch(resetCount(b))
}
function dec(e){
  dispatch(decreaseCount(e))
}

  return (
    <div>
      <h1>welcome to ne redux toolkit app</h1>
      <h1>count:{result}</h1>
      <button onClick={()=> inc(result +1)}>increase</button>
      <button onClick={()=>res(0)}>reset</button>
      <button onClick={()=> dec(result -1)}>decrease</button>
    </div>
  )
}

export default App
