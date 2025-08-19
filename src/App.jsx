import React, { useState } from 'react';
import './App.css';

function App() {

  const [ notes, setNotes ] = useState([]);
  const [ selectedNote, setSelectedNote ] = useState(null);
  const [ editedText, setEditedText ] = useState(null);

  const handleNoteAdd = () => {
    // 新しいオブジェクトの追加
    const newNote = {
      id: Date.now(),
      text: "新規ノート📝"
    }
    // console.log(newNote);
    setNotes([...notes, newNote]);
    setSelectedNote(newNote);
    setEditedText(newNote.text);
  };

  const handleSelect = (note) => {
    console.log(note);
    setSelectedNote(note);
    setEditedText(note.text);
  };

  const handleDelete = (noteId) => {
    const filterdNote = notes.filter((note)=> note.id !== noteId);
    console.log(filterdNote);
    setNotes(filterdNote);

    if(filterdNote.length > 0){
      const lastNote = filterdNote[filterdNote.length - 1];
      setSelectedNote(lastNote);
    } else {
      setSelectedNote(null);
    }
  };

  const handleChange = (e) => {
    console.log(e.target.value);
    setEditedText(e.target.value);
  };

  const handleSave = () => {
    const updatedNotes = notes.map((note)=>{
      if(note.id === selectedNote.id){
        return {...note, text: editedText}
      }
      return note;
    });
    // console.log(updatedNotes);
    setNotes(updatedNotes);
  }
  return (
    <div className="app-container">
      {/* sidebar */}
      <div className='sidebar'>
        <button id="create" onClick={handleNoteAdd}>ノート追加</button>
        <ul>
          {notes.map((note)=>(
          <li key={note.id} className={selectedNote.id === note.id ? "selected" : ""}>
            <button onClick={()=> handleDelete(note.id)} className='delete'>削除</button>
            <span onClick={() => handleSelect(note)}>{note.text}</span>
          </li>
          ))}
        </ul>
      </div>
      {/* main */}
      <div className='main'>
        {selectedNote ? (
          <>
          <h2>内容</h2>
          <textarea value={editedText} onChange={handleChange} />
          <button onClick={handleSave} className='save'>保存</button>
          </>
        ) : (
          <div>
            ノートを作成してください。
          </div>
        )}

      </div>
    </div>
  );
}

export default App

  // const [ count, setCount ] = useState(0)

  // const onClickCountUP = () => {
  //   setCount((prev) => {
  //     return prev + 1;
  //   })
  // }

  // const onClickCountDouble = () => {
  //   setCount((prev) => {
  //     return prev *2;
  //   })
  // }
  // const onClickCountReset = () => {
  //   setCount((prev) => {
  //     return prev = 0;
  //   })
  // }

  // return (
  //   <div className="App">
  //     <h2>カウント：
  //     <span style={{ color: (count > 0 ? 'royalblue' : count < 0 ? 'red' : 'black') }}> {count}</span>
  //     </h2>
  //     <Button btn_click={onClickCountUP} btn_txt='1増やす' />
  //     <Button btn_click={()=> {setCount(count-1)}} btn_txt='1減らす' />
  //     <Button btn_click={onClickCountDouble} btn_txt='×２' />
  //     <Button btn_click={onClickCountReset} btn_txt='リセット' />
  //   </div>
  // );