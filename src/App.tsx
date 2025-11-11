import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Dashboard } from "./pages/Dashboard";
import { Courses } from "./pages/Courses";
import { CourseDetails } from "./pages/CourseDetails";
import { Quiz } from "./pages/Quiz";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CustomThemeProvider } from "./context/ThemeContext";
import { UserProvider } from "./context/UserContext";


const client = new QueryClient();

function App() {
  return (
    <CustomThemeProvider>
      <BrowserRouter>
        <QueryClientProvider client={client}>
          <UserProvider>  
            <Navbar />
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/course/:id" element={<CourseDetails />} />
              <Route path="/quiz" element={<Quiz />} />
            </Routes>
          </UserProvider>
        </QueryClientProvider>
      </BrowserRouter>
    </CustomThemeProvider>
  );
}

export default App;
