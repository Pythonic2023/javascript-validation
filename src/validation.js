
const validationObject = {

    validate(id){
        const input = document.querySelector(`[data-id=${id}]`);
        const span = document.querySelector(`[data-id=${id}]` + " + span");
        if (id === "email-input"){
            this.checkMinimumCharacters(input, span);
            this.checkEmailAtSign(input, span);
        } else if (id === "password-input" || id === "confirm-password-input"){
            this.checkMinimumCharacters(input, span);
        }
    },

    checkEmailAtSign(input, span){
        const atSign = "@";
        if(input.value.search(atSign) === -1){
            const mustContainAtSignError = "Must contain '@' sign";
            span.textContent = mustContainAtSignError;
        }
    },

    checkMinimumCharacters(input, span){
        input.setCustomValidity("");
        if (input.validity.valid){
            span.textContent = "";
        }

        if (input.validity.tooShort){
            const tooShortError =  `Needs to be ${input.minLength} characters long`;
            span.textContent = tooShortError;
        }
    },

}

export {validationObject};