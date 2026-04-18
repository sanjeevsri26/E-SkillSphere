import { Button } from "../ui/button";
import FormControls from "./form-controls";


const CommonForm = ({
  handleSubmit,
  buttonText,
  formControls = [],
  formData = {},
  setFormData,
  isButtonDisabled = false 
}) => {

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      {/* Render Form Controls */}
      <FormControls
        formControls={formControls}
        formData={formData}
        setFormData={setFormData}
      />

      

      <Button disabled={isButtonDisabled} type="submit" className="w-full">
        {buttonText || "Submit"}
      </Button>
    </form>
  );
};

export default CommonForm;