
const validationObject = {

    validate(id){
        const input = document.querySelector(`[data-id=${id}]`);
        const span = document.querySelector(`[data-id=${id}]` + " + span");
        if (id === "email-input"){
            if(!this.checkMinimumCharacters(input, span)) return;
            if(!this.checkEmailAtSign(input, span)) return;
        } else if (id === "password-input"){
            if(!this.checkMinimumCharacters(input, span)) return;
            if(!this.hasSpecialCharacter(input, span)) return;
        } else if (id === "confirm-password-input"){
            if(!this.checkMinimumCharacters(input, span)) return;
            if(!this.hasSpecialCharacter(input, span)) return;
            if(!this.passwordCompare(input, span)) return;
        } else if (id === "postal-input"){
            if(!this.isPostal(input, span)) return;
            if (!this.checkMinimumCharacters(input, span)) return;
        }
    },

    checkInputLength(input, span){
        if(input.value.length === 0){
            input.setCustomValidity("");
            span.textContent = "";
            return true;
        } else {
            return false;
        }
    },

    checkEmailAtSign(input, span){
        const atSign = "@";
        if(input.value.search(atSign) === -1){
            input.checkValidity();
            if(this.checkInputLength(input, span)) return;
            const mustContainAtSignError = "Must contain '@' sign";
            input.setCustomValidity(mustContainAtSignError);
            span.textContent = mustContainAtSignError;
            return false;
        } else {
            input.setCustomValidity("");
            return true;
        }
    },

    checkMinimumCharacters(input, span){
        input.setCustomValidity("");
        if (!input.validity.tooShort){
            span.textContent = "";
            return true;
        }

        if (input.validity.tooShort){
            if(this.checkInputLength(input, span)) return;
            const tooShortError =  `Needs to be atleast ${input.minLength} characters`;
            input.setCustomValidity(tooShortError);
            span.textContent = tooShortError;
            return false;
        }
    },

    hasSpecialCharacter(input, span){
        const regex = /[!@#$%^&*]/;
        input.setCustomValidity("");
        if (input.value.match(regex) != null){
            span.textContent = "";
            return true;
        } else {
            if(this.checkInputLength(input, span)) return;
            const needSpecialCharacterError = "Please use !,@,#,$,%,^,&,* in password";
            input.setCustomValidity(needSpecialCharacterError);
            span.textContent = needSpecialCharacterError;
            return false;
        }
    },

    passwordCompare(input, span){
        const passwordField = document.querySelector(`[data-id="password-input"]`).value;
        const confirmPasswordField = input.value;
        input.setCustomValidity("");

        if (passwordField === confirmPasswordField){
            input.setCustomValidity("");
            span.textContent = "";
            return true;
        } else {
            if(this.checkInputLength(input, span)) return;
            const matchError = "Passwords must match";
            input.setCustomValidity(matchError);
            span.textContent = matchError;
            return false;
        }
        
    },

    isPostal(input, span){
        const areaCodeObject = {
            "canada": /^[a-z][0-9][a-z][0-9][a-z][0-9]$/,
            "usa": /^\d{5}$/,
            "mexico": /^\d{5}$/,
        }
        const selectValue = document.querySelector(`[data-id="country"]`).value;
        input.setCustomValidity("");
        if (input.value.match(areaCodeObject[selectValue])){
            console.log("match")
            span.textContent = "";
            return true;
        } else {
            if (this.checkInputLength(input, span)) return;
            const errorMessage = "Must be valid postal code";
            input.setCustomValidity(errorMessage);
            span.textContent = errorMessage;
            return false;
        }
    },

}

export {validationObject};