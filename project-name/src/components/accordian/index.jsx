import data from "./data";
import { useState } from "react";
import "./style.css";

export default function Accordian() {
  const [selected, setSelected] = useState(null);
  const [enableMultiSelection, setEnableMultiSelection] = useState(false);
  const [multiple, setMultiple] = useState([]);

    function handleSingleSelection(getCurrentId) {
        setMultiple([]);
    setSelected(getCurrentId === selected ? null : getCurrentId);
  }

  function handleMultipleSection(getMultipleId) {
    let copyMultiple = [...multiple];
    const index = copyMultiple.indexOf(getMultipleId);

    if (index == -1) {
        copyMultiple.push(getMultipleId);
    } else {
        copyMultiple.splice(index, 1);
    }
    setMultiple(copyMultiple);
    console.log(index, multiple);     
  }

  return (
    <div className="wrapper">
      <button onClick={() => setEnableMultiSelection(!enableMultiSelection)}>
        Enable MultiSection
      </button>
      <div className="accordian">
        {data && data.length > 0 ? (
          data.map((dataItem) => (
            <div className="item">
              <div
                onClick={
                  enableMultiSelection
                    ? () => handleMultipleSection(dataItem.id)
                    : () => handleSingleSelection(dataItem.id)
                }
                className="title"
              >
                <h3>{dataItem.question}</h3>
                <span>+</span>
              </div>
              {enableMultiSelection
                ? multiple.includes(dataItem.id) && (
                    <div className="content">{dataItem.answer}</div>
                  )
                : selected === dataItem.id && (
                    <div className="content">{dataItem.answer}</div>
                  )}
            </div>
          ))
        ) : (
          <div> No data found !!!! </div>
        )}
      </div>
    </div>
  );
}
