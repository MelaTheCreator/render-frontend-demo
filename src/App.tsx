import { useState, useEffect } from "react";
import type React from "react";
import "./App.css";
import ListItem from "./components/ListItem";
import { API_URL } from "./config";
const BASE_URL = API_URL; // Hier steht die Backend-URL

export type Task = {
  id: string;
  task: string;
};

function App() {
  const [task, setTask] = useState("");
  const [list, setList] = useState<Task[]>([]);

  useEffect(() => {
    getData();
  }, []);

  async function getData() {
    const response = await fetch(BASE_URL);
    const { data } = await response.json();
    console.log({ data });
    setList(data);
  }

  const handleNewTask = (evt: React.MouseEvent<HTMLButtonElement>) => {
    evt.preventDefault();
    setTask("");
    fetch(`${BASE_URL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ task }),
    }).then((res) => {
      console.log({ res });
      getData();
    });
  };

  const handleDeleteAll = (evt: React.MouseEvent<HTMLButtonElement>) => {
    evt.preventDefault();
    fetch(`${BASE_URL}`, {
      method: "DELETE",
    }).then((res) => {
      console.log({ res });
      getData();
    });
    // Hier sollen alle Daten gelöscht werden
    // Anschließend müssen die aktualisierten Daten abgerufen werden
  };

  return (
    <div className="app">
      <h1>Task List</h1>
      <form action="">
        <label>
          Add a new task
          <input
            type="text"
            value={task}
            onChange={(evt: React.ChangeEvent<HTMLInputElement>) =>
              setTask(evt.target.value)
            }
          />
        </label>
        <div className="buttonWrapper">
          <button onClick={handleNewTask}>New task</button>
          <button onClick={handleDeleteAll}>Delete all</button>
        </div>
      </form>
      <div className="listWrapper">
        <ul>
          {list.map((el, index) => (
            <ListItem
              key={index}
              task={el}
              list={list}
              setList={setList}
              getData={getData}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
