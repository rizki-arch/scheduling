import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "App";
import UserService from './utils/keycloak';
import { Provider } from 'react-redux';
import store from './redux/store'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Soft UI Context Provider
import { ArgonControllerProvider } from "context";

// react-perfect-scrollbar component
import PerfectScrollbar from "react-perfect-scrollbar";

// react-perfect-scrollbar styles
import "react-perfect-scrollbar/dist/css/styles.css";

const queryClient = new QueryClient();
const container = document.getElementById("root");
const root = createRoot(container);
 
const renderApp = () => root.render(
  <Provider store={store}>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ArgonControllerProvider>
          <PerfectScrollbar>
            <App />
          </PerfectScrollbar>
        </ArgonControllerProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </Provider>
);

UserService.initKeycloak(renderApp);
