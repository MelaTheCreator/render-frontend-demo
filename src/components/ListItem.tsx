import React, { useState } from "react";
import trash from "../assets/trash.svg";
import pen from "../assets/pen.svg";
import { API_URL } from "../config";
import type { Task } from "../App";
const BASE_URL = API_URL; // Hier steht die Backend-URL

type ListItemProps = {
  task: Task;
  list: Task[];
  setList: React.Dispatch<React.SetStateAction<Task[]>>;
  getData: () => Promise<void>;
};

export default function ListItem({ task, getData }: ListItemProps) {
  const [edit, setEdit] = useState(false);
  const [newTask, setNewTask] = useState("");

  const handleEdit = () => {
    if (!newTask.trim()) return;
    fetch(`${BASE_URL}/${task.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ task: newTask }),
    }).then((res) => {
      console.log({ res });
      setEdit(false);
      getData();
    });
    // Hier sollen die update Daten verschickt werden
    // Anschließend müssen die aktualisierten Daten abgerufen werden
  };

  const handleDelete = () => {
    fetch(`${BASE_URL}/${task.id}`, {
      method: "DELETE",
    }).then((res) => {
      console.log({ res });
      getData();
    });
    // Hier muss die Anfrage gemacht werden um einen Task zu löschen
    // Anschließend müssen die aktualisierten Daten abgerufen werden
  };

  return (
    <>
      <li>
        {task.task}
        <div className="imageWrapper">
          <img src={pen} onClick={() => setEdit(true)} />
          <img src={trash} onClick={handleDelete} />
        </div>
      </li>
      {edit && (
        <div className="editWrapper">
          <input
            value={newTask}
            onChange={(evt: React.ChangeEvent<HTMLInputElement>) =>
              setNewTask(evt.target.value)
            }
            className="editTask"
          />
          <button onClick={handleEdit}>OK</button>
        </div>
      )}
    </>
  );
}
