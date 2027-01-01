import { Header } from "@/widgets/header";

import { AppRouter } from "./router/AppRouter";

export const App = () => {
  return (
    <div>
      <Header />
      <AppRouter />
    </div>
  );
};