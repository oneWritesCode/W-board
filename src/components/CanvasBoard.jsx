import { useState, useRef, useEffect } from 'react';
import { Stage, Layer, Line, Rect, Text } from 'react-konva';

export default function CanvasBoard({ tool, elements, setElements, color, strokeWidth, onExport }) {
    const [isDrawing, setIsDrawing] = useState(false);
    const [currentElement, setCurrentElement] = useState(null);
    const stageRef = useRef();

    // Expose export function to parent component
    // useEffect(() => {
    //     if (onExport && stageRef.current) {
    //         const exportFunction = () => {
    //             const dataURL = stageRef.current.toDataURL();
    //             const link = document.createElement('a');
    //             link.download = 'drawing.png';
    //             link.href = dataURL;
    //             link.click();
    //         };
            
    //         // Replace the onExport function with our implementation
    //         onExport.current = exportFunction;
    //     }
    // }, [onExport]);

    const handleMouseDown = (e) => {
        const pos = e.target.getStage().getPointerPosition();
        
        // if (tool === 'pen') {
            setIsDrawing(true);
            setCurrentElement({
                type: 'line',
                points: [pos.x, pos.y],
                stroke: color,
                strokeWidth: strokeWidth,
                id: Date.now()
            });
        // } else if (tool === 'rect') {
        //     setCurrentElement({
        //         type: 'rect',
        //         x: pos.x,
        //         y: pos.y,
        //         width: 0,
        //         height: 0,
        //         stroke: color,
        //         strokeWidth: strokeWidth,
        //         fill: 'transparent',
        //         id: Date.now()
        //     });
        // } else if (tool === 'text') {
        //     const textNode = new window.Konva.Text({
        //         x: pos.x,
        //         y: pos.y,
        //         text: 'Double click to edit',
        //         fontSize: 16,
        //         fill: '#000000',
        //         id: Date.now()
        //     });
            //  
            // setElements([...elements, {
            //     type: 'text',
            //     x: pos.x,
            //     y: pos.y,
            //     text: 'Double click to edit',
            //     fontSize: strokeWidth * 8,
            //     fill: color,
            //     id: textNode.id()
            // }]);
        // }
    };

    const handleMouseMove = (e) => {
        if (!isDrawing && tool !== 'rect') return;
        
        const position = e.target.getStage().getPointerPosition();
        
        if (tool === 'pen' && isDrawing && currentElement) {
            setCurrentElement({
                ...currentElement,
                points: [...currentElement.points, position.x, position.y]
            });
        } else if (tool === 'rect' && currentElement) {
            setCurrentElement({
                ...currentElement,
                width: position.x - currentElement.x,
                height: position.y - currentElement.y
            });
        }
    };

    const handleMouseUp = () => {
        if (isDrawing || (tool === 'rect' && currentElement)) {
            if (currentElement) {
                setElements([...elements, currentElement]);
                setCurrentElement(null);
            }
            setIsDrawing(false);
        }
    };

    const handleTextDblClick = (element) => {
        const textNode = stageRef.current.findOne(`#${element.id}`);
        if (textNode) {
            textNode.hide();
            
            const textPosition = textNode.absolutePosition();
            const stageBox = stageRef.current.container().getBoundingClientRect();
            const areaPosition = {
                x: stageBox.left + textPosition.x,
                y: stageBox.top + textPosition.y,
            };

            const textarea = document.createElement('textarea');
            document.body.appendChild(textarea);
            textarea.value = element.text;
            textarea.style.position = 'absolute';
            textarea.style.top = areaPosition.y + 'px';
            textarea.style.left = areaPosition.x + 'px';
            textarea.style.width = textNode.width() - textNode.padding() * 2 + 'px';
            textarea.style.height = textNode.height() - textNode.padding() * 2 + 'px';
            textarea.style.fontSize = textNode.fontSize() + 'px';
            textarea.style.border = 'none';
            textarea.style.padding = '0px';
            textarea.style.margin = '0px';
            textarea.style.overflow = 'hidden';
            textarea.style.background = 'none';
            textarea.style.outline = 'none';
            textarea.style.resize = 'none';
            textarea.style.lineHeight = textNode.lineHeight();
            textarea.style.fontFamily = textNode.fontFamily();
            textarea.style.transformOrigin = 'left top';
            textarea.style.textAlign = textNode.align();
            textarea.style.color = textNode.fill();
            textarea.focus();

            const removeTextarea = () => {
                textarea.parentNode.removeChild(textarea);
                window.removeEventListener('click', handleOutsideClick);
                textNode.show();
                textNode.draw();
            };

            const handleOutsideClick = (e) => {
                if (e.target !== textarea) {
                    textNode.text(textarea.value);
                    removeTextarea();
                }
            };

            textarea.addEventListener('blur', () => {
                textNode.text(textarea.value);
                removeTextarea();
            });

            window.addEventListener('click', handleOutsideClick);
        }
    };

    return (
        <Stage
            ref={stageRef}
            width={window.innerWidth}
            height={window.innerHeight}
            onMouseDown={handleMouseDown}
            onMousemove={handleMouseMove}
            onMouseup={handleMouseUp}
            style={{ background: '#f0f0f0' }}
        >
            <Layer>
                {elements.map((element) => {
                    if (element.type === 'line') {
                        return (
                            <Line
                                key={element.id}
                                points={element.points}
                                stroke={element.stroke}
                                strokeWidth={element.strokeWidth}
                                tension={0.5}
                                lineCap="round"
                                lineJoin="round"
                            />
                        );
                    } else if (element.type === 'rect') {
                        return (
                            <Rect
                                key={element.id}
                                x={element.x}
                                y={element.y}
                                width={element.width}
                                height={element.height}
                                stroke={element.stroke}
                                strokeWidth={element.strokeWidth}
                                fill={element.fill}
                            />
                        );
                    } else if (element.type === 'text') {
                        return (
                            <Text
                                key={element.id}
                                id={element.id}
                                x={element.x}
                                y={element.y}
                                text={element.text}
                                fontSize={element.fontSize}
                                fill={element.fill}
                                onDblClick={() => handleTextDblClick(element)}
                            />
                        );
                    }
                    return null;
                })}
                
                {currentElement && (
                    <>
                        {currentElement.type === 'line' && (
                            <Line
                                points={currentElement.points}
                                stroke={currentElement.stroke}
                                strokeWidth={currentElement.strokeWidth}
                                tension={0.5}
                                lineCap="round"
                                lineJoin="round"
                            />
                        )}
                        {currentElement.type === 'rect' && (
                            <Rect
                                x={currentElement.x}
                                y={currentElement.y}
                                width={currentElement.width}
                                height={currentElement.height}
                                stroke={currentElement.stroke}
                                strokeWidth={currentElement.strokeWidth}
                                fill={currentElement.fill}
                            />
                        )}
                    </>
                )}
            </Layer>
        </Stage>
    );
}
