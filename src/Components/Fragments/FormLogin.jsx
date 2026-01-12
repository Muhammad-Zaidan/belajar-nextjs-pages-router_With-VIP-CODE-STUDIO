import Button from "../Elements/Button";
import InputForm from "../Elements/Input";
import { login } from "../../services/auth.service";
import { useState } from "react";

const FormLogin = () => {
  const [loginFailed, setLoginFailed] = useState("");
  const handleLogin = (event) => {
      event.preventDefault();
      // localStorage.setItem("username", event.target.username.value),
      // localStorage.setItem("password", event.target.password.value),
      const data = {
        username: event.target.username.value,
        password: event.target.password.value,
      };
      login(data, (status, res) => {
        if (status) {
          localStorage.setItem("token", res);
          window.location.href = "/products"
        } else {
          setLoginFailed(res.response.data);
        }
      });
  };
    return (
        <form onSubmit={handleLogin}>
          <InputForm
            label="username"
            type="text"
            placeholder="John Doe"
            name="username"
          />
          <InputForm
            label="Password"
            type="password"
            placeholder="********"
            name="password"
          />
          <Button variant="w-full bg-blue-600 hover:bg-blue-700" type="submit">
            Login
          </Button>
          {/* error message */}
          {loginFailed && 
            <div className="text-red-500 text-center my-3">
              {loginFailed}
            </div>
          } 
        </form>
    );
};

export default FormLogin;