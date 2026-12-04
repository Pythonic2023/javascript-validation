import "./styles.css";
import { validationObject } from "./validation.js";

document.querySelector('form').addEventListener("input", (event) => {
    if(event.target.dataset.id){
        validationObject.validate(event.target.dataset.id);
    }
})