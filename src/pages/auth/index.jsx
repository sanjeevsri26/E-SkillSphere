
import { Link } from "react-router-dom";
import * as Tabs from "@radix-ui/react-tabs";


import CommonForm from "@/components/common-form";
import { signInFormControls, signUpFormControls } from "@/config";
import { useContext, useState } from "react";
import { AuthContext } from "@/context/auth-context";

const AuthPage = () => {
  const [activeTab, setActiveTab] = useState("signin");

  const {
        signInFormData, setSignInFormData,
        signUpFormData, setSignUpFormData, handleRegisterUser, handleLoginUser } = useContext(AuthContext)


        function checkIfSignInFormIsValid(){
          return( 
            signInFormData &&
            signInFormData.userEmail !== '' && 
            signInFormData.password !== '' 
          )
        }

        function checkIfSignUpFormIsValid(){
          return( 
            signUpFormData &&
            signUpFormData.userName !== '' &&
            signUpFormData.userEmail !== '' && 
            signUpFormData.password !== '' 
          )
        }

      console.log(signInFormData);
      

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      
      {/* Header */}
      <header className="px-4 lg:px-6 h-14 flex items-center border-b bg-white">
        <Link to="/auth" className="flex items-center gap-2">
          <img src="/logo.png" alt="Logo" className="h-12 w-auto" />
        </Link>
      </header>

      {/* Auth Section */}
      <div className="flex items-center justify-center flex-1 px-4">
        <Tabs.Root
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full max-w-md"
        >
          <Tabs.List className="grid w-full grid-cols-2 mb-4 bg-slate-100 rounded-lg p-1">
            <Tabs.Trigger
              value="signin"
              className="py-2 rounded-md data-[state=active]:bg-white"
            >
              Sign In
            </Tabs.Trigger>

            <Tabs.Trigger
              value="signup"
              className="py-2 rounded-md data-[state=active]:bg-white"
            >
              Sign Up
            </Tabs.Trigger>
          </Tabs.List>

          {/* Sign In */}
          <Tabs.Content value="signin">
            <div className="bg-white p-6 rounded-lg shadow space-y-4">
              <h3 className="text-xl font-bold">
                Sign in to your account
              </h3>
              <p className="text-gray-500 mt-2">Enter your email and password to access your acount</p>
              <CommonForm
                formControls={signInFormControls}
                buttonText={"Sign In"}
                formData={signInFormData}
                setFormData={setSignInFormData}
                isButtonDisabled={!checkIfSignInFormIsValid()}
                  handleSubmit={handleLoginUser}   

              />
            </div>
          </Tabs.Content>

          {/* Sign Up */}
          <Tabs.Content value="signup">
            <div className="bg-white p-6 rounded-lg shadow space-y-4">
              <h3 className="text-xl font-bold">
                Create a new account
              </h3>
              <p className="text-gray-500 mt-2">Enter your details to get started</p>
              <CommonForm
                formControls={signUpFormControls}
                buttonText={"Sign Up"}
                formData={signUpFormData}
                setFormData={setSignUpFormData}
                isButtonDisabled={!checkIfSignUpFormIsValid()}
                handleSubmit={handleRegisterUser}
              />
            </div>
          </Tabs.Content>

        </Tabs.Root>
      </div>
    </div>
  );
};

export default AuthPage;