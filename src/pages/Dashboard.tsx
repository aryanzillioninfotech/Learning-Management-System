import { Typography, Box } from "@mui/material";
import { useUser } from "../context/UserContext";
import { ProgressChart } from "../components/ProgressChart";
import "./_Dashboard.scss";

export const Dashboard = () => {
  const { user } = useUser();

  return (
    <Box className="dashboard">
      <div className="dashboard-header">
        <Typography variant="h4">Welcome, {user.name}</Typography>
        <Typography>Your personalized learning dashboard</Typography>
      </div>

      <div className="dashboard-content">
        <div className="progress-section">
          <Typography variant="body1">Your Progress</Typography>
          <ProgressChart progress={user.progress} />
          <Typography>Quiz Score: {user.quizScore}/100</Typography>
        </div>
      </div>
    </Box>
  );
};
