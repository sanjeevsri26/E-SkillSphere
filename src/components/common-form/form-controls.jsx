import * as Select from "@radix-ui/react-select";

function FormControls({ formControls = [], formData = {}, setFormData }) {

  const handleChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const renderComponentByType = (controlItem) => {

    switch (controlItem.componentType) {

      // ================= INPUT =================
      case "input":
        return (
          <input
            id={controlItem.name}
            name={controlItem.name}
            type={controlItem.type}
            placeholder={controlItem.placeholder}
            value={formData[controlItem.name] || ""}
            onChange={(e) =>
              handleChange(controlItem.name, e.target.value)
            }
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-black"
          />
        );

      // ================= SELECT =================
      case "select":
        return (
          <Select.Root
            value={formData[controlItem.name] || undefined}   // ✅ important
            onValueChange={(value) =>
              handleChange(controlItem.name, value)
            }
          >
            <Select.Trigger className="w-full border border-gray-300 rounded-md p-2 text-left bg-white">
              <Select.Value placeholder={controlItem.placeholder} />
            </Select.Trigger>

            <Select.Portal>
              <Select.Content className="bg-white border rounded-md shadow-lg z-50">
                <Select.Viewport>
                  {controlItem.options?.map((option) => (
                    <Select.Item
                      key={option.id}         // ✅ use id
                      value={option.id}       // ✅ use id
                      className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                    >
                      <Select.ItemText>
                        {option.label}
                      </Select.ItemText>
                    </Select.Item>
                  ))}
                </Select.Viewport>
              </Select.Content>
            </Select.Portal>
          </Select.Root>
        );

      // ================= TEXTAREA =================
      case "textarea":
        return (
          <textarea
            id={controlItem.name}
            name={controlItem.name}
            placeholder={controlItem.placeholder}
            value={formData[controlItem.name] || ""}
            onChange={(e) =>
              handleChange(controlItem.name, e.target.value)
            }
            className="w-full border border-gray-300 rounded-md p-2"
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {formControls.map((controlItem) => (
        <div key={controlItem.name} className="space-y-2">
          <label
            htmlFor={controlItem.name}
            className="text-sm font-medium"
          >
            {controlItem.label}
          </label>

          {renderComponentByType(controlItem)}
        </div>
      ))}
    </div>
  );
}

export default FormControls;