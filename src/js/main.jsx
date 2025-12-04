import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'

// components
import SecondsCounter from './components/SecondsCounter';

let seconds = 0;
setInterval(function () {
  ReactDOM.createRoot(document.getElementById("root")).render(
    <SecondsCounter seconds={String(seconds).padStart(6, "0")} />);
  seconds++;
  console.log(seconds);
}, 1000);


