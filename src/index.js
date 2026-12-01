import "./styles.css";
import { emailValidation } from "./validation.js";

document.querySelector('body').addEventListener("input", (event) => {
    if(event.target.dataset){
        switch (event.target.dataset.id){
            case "email":
                emailValidation.checkMinimumCharacters(event.target.dataset.id);
                return;
            case "postal":
                console.log("postal");
                return;
            case "password":
                console.log("password");
                return;
            case "confirm-password":
                console.log("confirm");
                return;
        }
    }
})