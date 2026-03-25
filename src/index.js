import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { Auth0Provider } from "@auth0/auth0-react";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
   <Auth0Provider
      domain="dev-mq3e484nh4b1qdq1.us.auth0.com"
      clientId="tMr8XJ2FL00j8phevplPm5TKNsdckBkH"
      authorizationParams={{ redirect_uri: window.location.origin }}
    >
      <App />
    </Auth0Provider>
);



