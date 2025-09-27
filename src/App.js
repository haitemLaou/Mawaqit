import './App.css';
import Button from '@mui/material/Button';
import MainContent from './MainContent';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';



function App() {
  return (
    <div className="App" style={{
      width:"100vw",
      height:"100vh",
      alignItems:"center",
      display:"flex",
      justifyContent:"center",
    }}>
      <Container maxWidth="lg">
        <MainContent/>
      </Container>
      
    </div>
  );
}

export default App;
