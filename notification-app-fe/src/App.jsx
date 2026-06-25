import { useEffect } from "react";
import { Log } from "../../logging-middleware/logger";

function App() {
  useEffect(() => {
    Log("frontend", "info", "component", "Application started");
  }, []);

  return <h1>Campus Notification App</h1>;
}

export default App;