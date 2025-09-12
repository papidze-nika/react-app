import "./App.css";
import Alert from "./Components/Alert/Alert";

function App() {
  return (
    <div className="p-6 space-y-4">
      <Alert type="info">
        <h2 className="text-lg font-semibold">Information</h2>
        <p>This is an informational message.</p>
      </Alert>

      <Alert type="success">
        <h2 className="text-lg font-semibold">Success</h2>
        <p>Your action was successful.</p>
      </Alert>

      <Alert type="warning">
        <h2 className="text-lg font-semibold">Warning</h2>
        <p>Please be cautious.</p>
      </Alert>

      <Alert type="error">
        <h2 className="text-lg font-semibold">Error</h2>
        <p>An error has occurred.</p>
      </Alert>
    </div>
  );
}

export default App;
