import { Suspense, useMemo } from "react";
import { useSelector } from "react-redux";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { LinearProgress } from "@mui/material";
import { ToastContainer } from "react-toastify";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import themeConfigs from "./configs/theme.configs";
import MainLayout from "./components/layout/MainLayout";
import PageWrapper from "./components/common/PageWrapper";
import routes from "./routes/routes";

const PageFallback = () => (
  <LinearProgress sx={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 2000, height: 3 }} />
);

const withWrapper = (route) => (
  <Suspense fallback={<PageFallback />}>
    {route.state ? <PageWrapper state={route.state}>{route.element}</PageWrapper> : route.element}
  </Suspense>
);

const App = () => {
  const { themeMode } = useSelector((state) => state.themeMode);
  const theme = useMemo(() => themeConfigs.custom({ mode: themeMode }), [themeMode]);

  return (
    <ThemeProvider theme={theme}>
      <ToastContainer
        position="bottom-left"
        autoClose={4000}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        pauseOnHover
        theme={themeMode}
      />
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            {routes.map((route) => route.index ? (
              <Route index key="index" element={withWrapper(route)} />
            ) : (
              <Route path={route.path} key={route.path} element={withWrapper(route)} />
            ))}
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
