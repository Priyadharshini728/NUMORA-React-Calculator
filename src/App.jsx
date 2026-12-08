
import Calculator from "./Calculator";
import "./App.css";

function App() {
  return (
    <div className="app-container">

      <div className="visual-background">
        <div className="orb orb-one"></div>
        <div className="orb orb-two"></div>
        <div className="orb orb-three"></div>

        <div className="ring ring-one"></div>
        <div className="ring ring-two"></div>

        <div className="shape shape-one"></div>
        <div className="shape shape-two"></div>
        <div className="shape shape-three"></div>
      </div>

      <header className="main-header">
        <h1>NUMORA</h1>
        <p>A SMARTER WAY TO CALCULATE</p>
      </header>

      <main className="main-content">
        <Calculator />
      </main>

      
<footer className="main-footer">
  <p>
    <strong>Name:</strong> Priyadharshini P
  </p>
  <p>
    <strong>Register No:</strong> 212224040252
  </p>
</footer>
</div>
);
}

export default App;
