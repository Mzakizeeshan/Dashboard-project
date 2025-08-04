import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "react-router-dom";

function Singup() {
  return (
    <div className="flex justify-center items-center h-screen">
      <Card className="w-full max-w-sm ">
        <CardHeader>
          <CardTitle>Create New Account</CardTitle>
          <CardDescription>Enter Required Datail Below To Create New Account</CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Full Name</Label>
                <Input id="fullname" type="text" placeholder="Ali" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="Password">Password</Label>

                <Input id="password" type="password" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>

                <Input id="confirmPassword" type="Password" required />
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col ">
          <Button type="submit" className="w-full">
            Login
          </Button>

          <span className="justify-center">
            Already have an account<Button variant="link"><Link to="/login">Login</Link> </Button>
          </span>
        </CardFooter>
      </Card>
    </div>
  );
}

export default Singup;
