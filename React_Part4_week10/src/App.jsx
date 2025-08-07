
import { BrowserRouter, Routes, Route, Link, useNavigate, Outlet } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} /> {/* Default route */}
          <Route path="neet/online-coaching-class-11" element={<Class11Program />} />
          <Route path="neet/online-coaching-class-12" element={<Class12Program />} />
          <Route path="*" element={<ErrorPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

function Header() {
  return (
    <div>
      <Link to="/">Allen</Link>
       |
        <Link to="/neet/online-coaching-class-11">Class 11</Link> 
        |
      <Link to="/neet/online-coaching-class-12">Class 12</Link>
    </div>
  );
}

function Layout() {
  return (
    <div style={{ height: "100vh" }}>
      <Header />
      <div style={{ height: "90vh" ,background:"grey"}}>
        <Outlet /> {/* Renders child routes here */}
      </div>
      <footer>Footer</footer>
    </div>
  );
}

function Class11Program() {
  return <div>Neet program for 11th class</div>;
}

function Class12Program() {
  const navigate = useNavigate();

  function redirectUser() {
    navigate("/");
  }

  return (
    <div>
      Neet program for 12th class
      <button onClick={redirectUser}>Go back to landing page</button>
    </div>
  );
}

function Landing() {
  return <div>Welcome to Allen</div>;
}

function ErrorPage() {
  return (
    <div>
      Sorry, page not found.
      <br />
      <Link to="/">Go back to the homepage</Link>
    </div>
  );
}

export default App;


// Link tag is used to bring just needed data it doesn't provide u complete html and doesn't bring the complete page every time so it is better to use link tag instead of a tag

// there is another way to navigate which is by using navigate hook it is used when u want any user to navigate to a differnt page after  a time interval let say 10 sec