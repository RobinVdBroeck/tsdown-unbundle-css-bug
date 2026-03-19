import { Button as Button1 } from "ui-button-1";
import { Button as Button2 } from "ui-button-2";
import { Button as Button3 } from "ui-button-3";

export function App() {
  return (
    <div>
      <h1>App</h1>
      <h2>Button 1 — unbundle: true, plain CSS</h2>
      <Button1>Click me</Button1>

      <h2>Button 2 — unbundle: false, plain CSS</h2>
      <Button2>Click me</Button2>

      <h2>Button 3 — unbundle: true, CSS modules</h2>
      <Button3>Click me</Button3>
    </div>
  );
}
