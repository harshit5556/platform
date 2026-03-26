import Input from "../components/Input/Input";
import Alert from "../components/Alert/Alert";

const Settings = () => {
  return (
    <div>
      <h1>Settings</h1>

      <Alert message="Settings saved successfully!" />

      <Input label="Email" placeholder="Enter email" />
    </div>
  );
};

export default Settings;