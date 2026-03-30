import React from "react";

export function UserForm ()
{
    
      const [state, setState] = React.useState( {name: '', age:  0, email: '',phone: '', nameValid: false, ageValid: false, emailValid: false, phoneValid: false}, );
       
      function validateAge(age){
          return (age>16 && age<90);
      }
      function validateName(name){
          return name.length>2;
      }

     function validateEmail(email){
          return email.length>5;
      }

           function validatePhone(phone){
          return phone.length>10;
      }

      function onAgeChange(e) {
          var val = e.target.value;
          var valid = validateAge(val);
          setState({...state, age: val, ageValid: valid});
      }
      function onNameChange(e) {
          var val = e.target.value;
          var valid = validateName(val);
          setState({...state, name: val, nameValid: valid});
      } 

              function onEmailChange(e) {
          var val = e.target.value;
          var valid = validateEmail(val);
          setState({...state, email: val, emailValid: valid});
      } 

            function onPhoneChange(e) {
          var val = e.target.value;
          var valid = validatePhone(val);
          setState({...state, phone: val, phoneValid: valid});
      } 

      function handleSubmit(e) 
      {         
          if(state.nameValid === true && state.ageValid===true)
          {
              alert(`Имя: ${state.name} Возраст: ${state.age} Почта: ${state.email} Телефон: ${state.phone}`);
          }
          else
          {
            e.preventDefault();
          }
      } 
      
      var agevalid = state.ageValid===true? "valid":"invalid";
      var namevalid =  state.nameValid===true? "valid":"invalid";
            var emailvalid =  state.emailValid===true? "valid":"invalid";
                        var phonevalid =  state.phoneValid===true? "valid":"invalid";
        return (    
              <form onSubmit={handleSubmit}>
                <img src="./avatar_18751874.png"></img>
                  <p>
                      <label class="design_label">Имя:</label><br />
                      <input class="design_input" type="text" value={state.name} onChange={onNameChange} />
                      <span className={namevalid}> Больше 3х символов</span>
                  </p>
                  <p>
                      <label class="design_label">Возраст:</label><br />
                      <input class="design_input" type="number" value={state.age} onChange={onAgeChange}  />
                     <span className={agevalid}> от 16 до 70</span>
                  </p>


                                    <p>
                      <label class="design_label">Почта:</label><br />
                      <input class="design_input" type="email" value={state.email} onChange={onEmailChange} />
                      <span className={namevalid}> Больше 5х символов</span>
                  </p>
                  <p>
                      <label class="design_label">Телефон:</label><br />
                      <input class="design_input" type="number" value={state.phone} onChange={onPhoneChange}  />
                     <span className={phonevalid}>380...</span>
                  </p>
                  
                  <input class="but" type="submit" value="Отправить" />
              </form>  
          );
}
