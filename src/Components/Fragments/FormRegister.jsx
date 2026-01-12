import Button from "../Elements/Button";
import InputForm from "../Elements/Input";

const FormRegister = () => {
    return (
        <form action="">
          <InputForm
            label="Fullname"
            type="text"
            placeholder="Insert Your Name Here!..."
            name="fullname"
          />
          <InputForm
            label="Email"
            type="email"
            placeholder="example@mail.com"
            name="email"
          />
          <InputForm
            label="Password"
            type="password"
            placeholder="********"
            name="password"
          />
          <InputForm
            label="Confirm Password"
            type="password"
            placeholder="********"
            name="confirm"
          />
          <Button variant="w-full bg-blue-600 hover:bg-blue-700">
            Register
          </Button>
        </form>
    );
};

export default FormRegister;