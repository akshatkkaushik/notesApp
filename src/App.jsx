import { useState } from 'react'

function App() {
 const [note, setNote] = useState('')
 const [details, setDetails] = useState('')
 const [Task, setTask] = useState([])

  const submitHandler=(e)=>{
    e.preventDefault()
    const copyTask=[...Task]
    copyTask.push({note,details})
    setTask(copyTask)
    setNote('')
    setDetails('')
  }
 const deleteNote=(idx)=>{
  const copyTask=[...Task]
  copyTask.splice(idx,1)
  setTask(copyTask)
 }
  return (
    <div className="bg-black flex flex-col lg:flex-row lg:h-screen gap-6 text-white p-8">
      <form 
      onSubmit={(e)=>{
        submitHandler(e)
      }}
      className="bg-gray-900 flex flex-col p-5 gap-8 lg:w-1/2 items-center rounded ">
        <h1 className="text-4xl font-medium">Add Notes</h1>
        
        <input
          value={note}
          onChange={(e)=>{
            setNote(e.target.value)
          }}
          className="border-2 py-3 mt-8 px-4 text-2xl font-medium border-white outline-none w-full rounded"
          type="text"
          placeholder="Enter Here"
        />

        <textarea
          className="border-2 h-32 py-3 px-4 text-2xl font-medium w-full border-white outline-none rounded"
          name=""
          id=""
          value={details}
          onChange={(e)=>{
            setDetails(e.target.value)
          }}
          placeholder="Enter details"
        ></textarea>

        <button className="w-1/2 py-5 text-3xl font-medium active:scale-95 transition-transform duration-150 bg-white text-black border-2 border-white rounded-2xl">
          Add
        </button>

      </form>
      <div className="bg-gray-900 flex-1 flex flex-col items-center gap-10">
        <div className="text-4xl font-medium py-5">Recent Notes</div>
        <div className="flex justify-start gap-5 flex-wrap px-5 w-full overflow-y-auto scrollbar-hide">
          {Task.map(function(elem,idx){
            return (
              <div
                key={idx}
                className="bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] bg-cover  flex flex-col justify-between pt-6 pb-2.75 items-center rounded-xl h-50 w-45 overflow-hidden"
              >
                <div className="w-full  overflow-hidden overflow-y-auto">
                  <h2 className="text-black text-2xl w-full font-bold px-4 py-2 wrap-break-word">
                    {elem.note}
                  </h2>
                  <p className="text-gray-600 px-4 leading-tight font-semibold wrap-break-word">
                    {elem.details}
                  </p>
                </div>
                <button
                  onClick={() => {
                    deleteNote(idx);
                  }}
                  className="bg-red-500 py-1 rounded w-3/4 active:scale-95 transition-transform duration-150"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App
