import './App.css';
// 1. Import your new component
import SimpleForm from './SimpleForm';

function App() {
  return (
    <div className="App" style={{ padding: '20px' }}>
      <h1>React Forms Demo</h1>
      {/* 2. Render your component here */}
      <SimpleForm />
    </div>
  );
}

export default App;