import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod";

const formSchema = z.object({
  email: z.email(),
  password: z.string().min(3).max(8),
});

function App() {
  const {
    register,
    formState: { disabled , errors},
    handleSubmit,
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(formSchema),
  });

  console.log(errors)

  const handleSubmitForm = (data) => {
    console.log("submit", data);
  };
  return (
    <div>
      <form onSubmit={handleSubmit(handleSubmitForm)}>
        <div>
          <input
            type="email"
            placeholder="Enter your email"
            {...register("email")}
          />
        </div>

        <div>
          <input
            type="password"
            placeholder="Enter your password"
            {...register("password")}
          />
          {errors.password && <p style={{color:'red'}}>{errors.password.message}</p>}
        </div>
        <button type="submit" disabled={disabled}>
          Submit
        </button>
      </form>
    </div>
  );
}

export default App;
