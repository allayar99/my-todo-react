import styled from "styled-components";


export const Wrapper = styled.div`
display: flex;

background-color: #4361f5;
justify-content: center;

height: 1000px;

`
export const Container = styled.div`
position: absolute;
display: flex;

justify-content: center;
flex-direction: column;

margin-top: 220px;

border-radius: 5px;

background-color: #65eaf1;

width: 800px;
height: auto;

text-align: start;

`

export const Box = styled.div`
display: flex;
flex-direction: row;

justify-content: center;

`

export const Boxinput = styled.input`

display: flex;

margin-top: 30px;

width: 550px;
height: 40px;

border-radius: 5px;


`
export const Btn = styled.button`
background-color: aqua;

display: flex;

margin-top: 30px;

width: 60px;
height: 45px;

align-items: center;
text-align: center;

border-radius: 5px;


`

export const Newtask = styled.li`
background-color: white;

display: flex;

justify-content: space-between;

width: 613px;
height: 40px;

margin-top: 10px;
margin-left: 50px;
padding: 3px;

border: 1px solid black;
border-radius: 5px;

font-size: larger;
font-family: 'Courier New', Courier, monospace;

align-items: center;
text-align: start;

`

export const Delebtn = styled.button`
background-color: aqua;

display: flex;


width: 60px;
height: 42px;

text-align: center;
align-items: center;

border-radius: 5px;
`