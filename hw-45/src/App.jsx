// import { useForm, Controller } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import * as z from "zod";
// import Input from "./components/input";

// const formSchema = z.object({
//   email: z.email(),
//   password: z.string().min(3).max(8),
// });

// function App() {
//   const {
//     control,
//     formState: { disabled, errors },
//     handleSubmit,
//   } = useForm({
//     defaultValues: {
//       email: "email@gmail.com",
//       password: "111",
//     },
//     resolver: zodResolver(formSchema),
//     mode: 'onBlur'
//   });

//   console.log(errors);

//   const handleSubmitForm = (data) => {
//     console.log("submit", data);
//   };
//   return (
//     <div>
//       <form onSubmit={handleSubmit(handleSubmitForm)}>
//         <div>
//           <Controller
//             name="email"
//             control={control}
//             render={({ field }) => (
//               <Input {...field} type="email" placeholder="Enter your email" />
//             )}
//           />
//         </div>

//         <div>
//           <Controller
//             name="password"
//             control={control}
//             render={({ field }) => (
//               <Input
//                 {...field}
//                 type="password"
//                 placeholder="Enter your password"
//               />
//             )}
//           />
//           {errors.password && (
//             <p style={{ color: "red" }}>{errors.password.message}</p>
//           )}
//         </div>
//         <button type="submit" disabled={disabled}>
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// }

// export default App;
import styles from "./App.module.scss";
import Button from "./components/Button/Button";

function App() {
  return (
    <div className="main">
      <button className={styles.button}>Icon</button>
      <div className="box"></div>
      <Button />
    </div>
  );
}
export default App;
