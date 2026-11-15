import { HashRouter, Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import { Home } from "./components/semana1/Home";
import { Flex } from "./components/semana1/Flex";
import { Grid } from "./components/semana1/Grid";
import AppComponent from "./components/semana1/Apps";
import { Form } from "./components/semana2/Form";
import Botones from "./components/semana2/Botones";

function App() {
  return (
    <HashRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/flex" element={<Flex />} />
        <Route path="/grid" element={<Grid />} />
        <Route path="/form" element={<Form />} />
        <Route path="/buttons" element={<Botones />} />
        <Route path="/app" element={<AppComponent />} />
        <Route path="*" element={<h1>Página no encontrada</h1>} />
      </Routes>
    </HashRouter>
  );
}
export default App;
