import React from "react";
import "./SnakeControls.scss";

const SnakeControls = ({ visible, disabled, onDirectionChange }) => {
  // Controles tactiles para mover la serpiente.
  return (
    <div
      className="snake-controls"
      id="snake-controls"
      hidden={!visible}
    >
      <button type="button" onClick={() => onDirectionChange("up")} disabled={disabled}>▲</button>
      <div>
        <button type="button" onClick={() => onDirectionChange("left")} disabled={disabled}>◀</button>
        <button type="button" onClick={() => onDirectionChange("down")} disabled={disabled}>▼</button>
        <button type="button" onClick={() => onDirectionChange("right")} disabled={disabled}>▶</button>
      </div>
    </div>
  );
};

export default SnakeControls;
