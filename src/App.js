import React, { useState } from "react";

function App() {
  const [cards, setCards] = useState([1, 2, 3, 4]);

  const colors = ["lightblue", "lightgreen", "lightpink"];
  const pageColors = ["#f3f4f6", "#fde68a", "#e9d5ff"];

  const [colorIndex, setColorIndex] = useState(0);
  const [pageColorIndex, setPageColorIndex] = useState(0);

  const addCard = () => {
    setCards([...cards, cards.length + 1]);
  };

  const deleteCard = () => {
    if (cards.length > 0) {
      setCards(cards.slice(0, -1));
    }
  };

  const changeCardColor = () => {
    const nextIndex = (colorIndex + 1) % colors.length;
    setColorIndex(nextIndex);
  };

  const changePageColor = () => {
    const nextIndex = (pageColorIndex + 1) % pageColors.length;
    setPageColorIndex(nextIndex);
  };

  const buttonStyle = {
    margin: "5px",
    padding: "10px 15px",
    cursor: "pointer",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "white"
  };

  return (
    <div
      style={{
        backgroundColor: pageColors[pageColorIndex],
        minHeight: "100vh",
        padding: "20px"
      }}
    >
      <h1 style={{ textAlign: "center" }}>Task</h1>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button onClick={addCard} style={buttonStyle}>Add Card</button>
        <button onClick={deleteCard} style={buttonStyle}>Delete Card</button>
        <button onClick={changeCardColor} style={buttonStyle}>Change Card Color</button>
        <button onClick={changePageColor} style={buttonStyle}>Change Page Color</button>
      </div>

      <div style={{ overflowX: "auto" }}>
        <div style={{ display: "flex", gap: "20px", width: "max-content" }}>
          {cards.map((card, index) => (
            <div
              key={index}
              style={{
                width: "200px",
                height: "120px",
                backgroundColor: colors[colorIndex],
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
              }}
            >
              Card {card}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;