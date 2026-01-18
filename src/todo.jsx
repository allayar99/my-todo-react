
import React, { useState } from 'react';
import { Box, Boxinput, Btn, Container, Delebtn, Newtask, Wrapper } from './styles/styletodo';

const TodoComp = () => {
  const [task, setTask] = useState([]);
  const [newTask, setNewTask] = useState("");

  const addTodo = () => {
    if (newTask.trim() !== "") {
      setTask([...task, newTask]);
      setNewTask(""); // инпутты тазалау
    }
  };
  return (
    <>
    <Wrapper>
    <Container>
    <Box>
      <Boxinput
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
      />
      <Btn onClick={addTodo}>ADD</Btn>
   </Box>
      <ul>
        {task.map((data, index) => (
          <Newtask key={index}>{data}
          <Delebtn onClick={() => removenewTask(data)}>Delete</Delebtn></Newtask>
        ))}
      </ul>
     </Container>
    </Wrapper>
    </>
  );
};

export default TodoComp;
