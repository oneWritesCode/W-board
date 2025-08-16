import { useState, useRef } from 'react';
import Toolbar from './components/Toolbar.jsx';
import CanvasBoard from './components/CanvasBoard.jsx';

function App() {
  const [tool, setTool] = useState('pen');
  const [elements, setElements] = useState([]);
  const [color, setColor] = useState('#000000');
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [showInstructions, setShowInstructions] = useState(true);
  const exportRef = useRef();

  // const handleClear = () => {
  //   setElements([]);
  // };

  // const handleExport = () => {
  //   if (exportRef.current) {
  //     exportRef.current();
  //   }
  // };

  return (
    <>
      {/* <Toolbar 
        tool={tool} 
        setTool={setTool}
        color={color}
        setColor={setColor}
        strokeWidth={strokeWidth}
        setStrokeWidth={setStrokeWidth}
        onClear={handleClear}
        onExport={handleExport}
      /> */}
      
      {/* {showInstructions && (
        <div className="fixed top-4 right-4 bg-white shadow-lg rounded-lg p-4 max-w-sm">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-gray-800">How to Use</h3>
            <button 
              onClick={() => setShowInstructions(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• <strong>Pen:</strong> Click and drag to draw</li>
            <li>• <strong>Rectangle:</strong> Click and drag to create</li>
            <li>• <strong>Text:</strong> Click to place, double-click to edit</li>
            <li>• <strong>Color:</strong> Use the color picker</li>
            <li>• <strong>Stroke:</strong> Adjust line thickness</li>
          </ul>
        </div>
      )} */}
      
      <CanvasBoard
        tool={tool}
        elements={elements}
        setElements={setElements}
        color={color}
        strokeWidth={strokeWidth}
        onExport={exportRef}
      />
    </>
  );
}

export default App;