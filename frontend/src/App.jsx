import { useState } from "react"
import axios from 'axios'
import { useEffect } from "react"
function App() {



  const [evalue, setevalue] = useState("")
  const [fruit, setfruit] = useState([])

  useEffect(function () {
    axios.get("http://localhost:5000/fruitlist").then(function (data) {
      setfruit(data.data)
      console.log(data)
    })
  }, [])

  function handlevalue(evt) {
    setevalue(evt.target.value)
  }

  function add() {

    axios.post("http://localhost:5000/addfruit", { newFruit: evalue })
    setfruit([...fruit, { name: evalue }]);
    setevalue("");
  }

  async function deleteFruit(id) {
    try {
      const response = await axios.delete(`http://localhost:5000/deletefruit/${id}`);
      setfruit(response.data); // update list after delete
    } catch (error) {
      console.error("Error deleting fruit:", error);
    }
  }

  return (

    <div className="todo-container">
      <div className="todo-box">
        <h1>TODO MERN APP</h1>
        <input onChange={handlevalue} value={evalue} placeholder="Enter task" />
        <button className="add" onClick={add}>Add</button>

        <div className="list">
          {fruit.map((item, index) => {
            return (
              <div key={index}>
                <span className="head">{item.name}</span>
                <button onClick={() => deleteFruit(item._id)} className="delete-btn">Delete</button>
              </div>

            )
          })}
        </div>

      </div>
    </div>

  )
}

export default App