// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardAction,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { useFormik } from "formik";
// import { Link } from "react-router-dom";
// import * as yup from "yup";



// function Login() {
//   const initialValues = {
//     email: "",
//     password: "",
//   };

//   const LoginSchema = yup.object().shape({
//     email: yup.string().email("Invalid email").required("Email is required"),
//     password: yup.string().required("password is required"),
//   });

//   const formik = useFormik({
//     initialValues: initialValues,
//     validationSchema: LoginSchema,
//     onSubmit: (value) => {
//       console.log(value);
//     }
//   })

//   }

//    (
//     <div className="flex justify-center items-center h-screen">
//       <Card className="w-full max-w-sm ">
//         <CardHeader>
//           <CardTitle>Login to your account</CardTitle>
//           <CardDescription>
//             Enter your email below to login to your account
//           </CardDescription>
//         </CardHeader>
//         <CardContent>
//           <form>
//             <div className="flex flex-col gap-6">
//               <div className="grid gap-2">
//                 <Label htmlFor="email">Email</Label>
//                 <Input
//                   id="email"
//                   type="email"
//                   placeholder="m@example.com"
//                   required
//                   value={formik.values.email}
//                   onChange={formik.handleChange}
//                 />
//               </div>
//               {formoik.errors.email && formik.touched.name && (
//                 <span className="text-red-500 text -[12px"> 
//                 {formik.errors.name} 
//                 </span>
//               )}
//               <div className="grid gap-2">
//                 <div className="flex items-center">
//                   <Label htmlFor="password">Password</Label>
//                   <Link
//                     to="/forgotpassword"
//                     className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
//                   >Forget Password</Link>
//                 </div>
//                 <Input id="password"
//                  type="password"
//                  value={formik.value.password}
//                  onChange={formik.handleChange}
//                   required />

            
//               </div>
//          {formoik.errors.email && formik.touched.email && (
//                 <span className="text-red-500 text -[12px"> 
//                 {formik.errors.email} 
//                 </span>
//               )}
//             </div>

//           </form>
//         </CardContent>
//         <CardFooter className="flex-col ">
//           <Button 
//            type="submit"
//             className="w-full">
//           Login
//           </Button>

//           <span className="justify-center">
//             Create new Account
//             <Button variant="link"  >
//               <Link
//                 to="/singup"
//               >
//                 SingUp
//               </Link>
//             </Button>
//           </span>
//         </CardFooter>
//       </Card>
//     </div>
//   );

// export default Login;


import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useFormik } from "formik";
import { Link } from "react-router-dom";
import * as yup from "yup";

function Login() {
  const initialValues = {
    email: "",
    password: "",
  };

  const LoginSchema = yup.object().shape({
    email: yup.string().email("Invalid email").required("Email is required"),
    password: yup.string().required("Password is required"),
  });

  const formik = useFormik({
    initialValues,
    validationSchema: LoginSchema,
    onSubmit: (values) => {
      console.log("Login Data:", values);
    },
  });

  return (
    <div className="flex justify-center items-center h-screen">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={formik.handleSubmit}>
            <div className="flex flex-col gap-6">
            
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="m@example.com"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.errors.email && formik.touched.email && (
                  <span className="text-red-500 text-sm">{formik.errors.email}</span>
                )}
              </div>

              {}
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <Link
                    to="/forgotpassword"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forget Password
                  </Link>
                </div>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.errors.password && formik.touched.password && (
                  <span className="text-red-500 text-sm">{formik.errors.password}</span>
                )}
              </div>

              <Button type="submit" className="w-full">
                Login
              </Button>
            </div>
          </form>
        </CardContent>

        <CardFooter className="flex-col">
          <span className="text-sm mt-2">
            Don't have an account?
            <Button variant="link">
              <Link to="/signup">Sign Up</Link>
            </Button>
          </span>
        </CardFooter>
      </Card>
    </div>
  );
}

export default Login;
