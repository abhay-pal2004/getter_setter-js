class User {
    constructor(email, password){
        this.email = email;
        this.password = password;
    }

    get email(){
        return this._email.toUpperCase();  // toUpperCase (not ToUpperCase)
    }
    
    set email(value){
        this._email = value;
    }

    get password(){
        return `${this._password}abhay`;
    }
    
    set password(value){
        this._password = value;
    }
}

const abhay = new User("abhaypal12@gmail.com", "arp@234");
console.log(abhay.email);     // will print email in uppercase
console.log(abhay.password);  // will print password + abhay
