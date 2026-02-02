// index.js
import { greeting } from "./greeting.js";
import "./styles.css";

console.log("Hello, Odinite!");
console.log(greeting);

// src/index.js
import odinImage from "./odin.png";

const image = document.createElement("img");
image.src = odinImage;

document.body.appendChild(image);
