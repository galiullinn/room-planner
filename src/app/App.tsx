import { Header } from "@/widgets/header";

import { AppRouter } from "./router/AppRouter";

export const App = () => {
  return (
    <div className="app">
      <Header />
      <div className="page-wrapper">
        <AppRouter />
      </div>
    </div>  
  );
};