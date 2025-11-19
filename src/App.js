import './App.css';
import Banner from './Components/Banner';
import Header from './Components/Header';
import Google from './Components/google';
import PopularProduct from './Components/popularproduct';
import Statistika from './Components/statistika';
import PerfectBeauty from './Components/PerfectBeauty';

function App() {
  return (
    <div className="App">
        <Header/>
        <Banner/>
        <Google/>
        <PopularProduct/>
        <Statistika/>
        <PerfectBeauty/>
    </div>
  );
}

export default App;
