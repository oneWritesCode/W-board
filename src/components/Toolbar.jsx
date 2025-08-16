import { Square, Trash2, Palette, Download } from "lucide-react";

export default function Toolbar({ tool, setTool, color, setColor, strokeWidth, setStrokeWidth, onClear, onExport }) {
    return (
        <div className="fixed top-4 left-4 bg-white shadow-lg rounded-lg p-4 flex flex-col gap-4 min-w-[200px]">
            <div className="flex gap-2">
                <button
                    className={`p-2 rounded ${tool === 'pen' ? 'bg-blue-200 border-2 border-blue-400' : 'bg-gray-100 hover:bg-gray-200'}`}
                    onClick={() => setTool('pen')}
                    title="Pen Tool"
                >
                    ✏️
                </button>
                <button
                    className={`p-2 rounded ${tool === 'rect' ? 'bg-blue-200 border-2 border-blue-400' : 'bg-gray-100 hover:bg-gray-200'}`}
                    onClick={() => setTool('rect')}
                    title="Rectangle Tool"
                >
                    <Square size={20} />
                </button>
                <button
                    className={`p-2 rounded ${tool === 'text' ? 'bg-blue-200 border-2 border-blue-400' : 'bg-gray-100 hover:bg-gray-200'}`}
                    onClick={() => setTool('text')}
                    title="Text Tool"
                >
                    <span className="font-bold text-lg">T</span>
                </button>
            </div>

            <div className="flex items-center gap-2">
                <Palette size={16} className="text-gray-600" />
                <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer border border-gray-300"
                    title="Color Picker"
                />
            </div>

            <div className="flex flex-col gap-1">
                <label className="text-sm text-gray-600">Stroke Width</label>
                <input
                    type="range"
                    min="1"
                    max="20"
                    value={strokeWidth}
                    onChange={(e) => setStrokeWidth(parseInt(e.target.value))}
                    className="w-full"
                />
                <span className="text-xs text-gray-500">{strokeWidth}px</span>
            </div>

            <div className="flex gap-2">
                <button
                    className="flex items-center gap-2 p-2 bg-red-100 hover:bg-red-200 text-red-700 rounded transition-colors flex-1"
                    onClick={onClear}
                    title="Clear Canvas"
                >
                    <Trash2 size={16} />
                    Clear
                </button>
                <button
                    className="flex items-center gap-2 p-2 bg-green-100 hover:bg-green-200 text-green-700 rounded transition-colors flex-1"
                    onClick={onExport}
                    title="Export as Image"
                >
                    <Download size={16} />
                    Export
                </button>
            </div>
        </div>
    );
}
