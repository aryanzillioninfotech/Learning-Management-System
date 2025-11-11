import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getCourseById } from "../api";
import { Box, Typography, Button, LinearProgress } from "@mui/material";
import { useUser } from "../context/UserContext";
import { useState } from "react";
import "./_CourseDetails.scss";

export const CourseDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { data } = useQuery({
    queryKey: ["course", id],
    queryFn: () => getCourseById(Number(id)),
  });
  const { updateProgress } = useUser();
  const [completed, setCompleted] = useState(0);

  if (!data) return <Typography>Loading...</Typography>;

  const handleComplete = () => {
    const newProgress = Math.min(100, completed + 100 / data.lessons.length);
    setCompleted(newProgress);
    updateProgress(newProgress);
  };

  return (
    <Box className="course-details">
      <Typography variant="h5">{data.title}</Typography>
      <LinearProgress variant="determinate" value={completed} />
      <div className="lesson-list">
        {data.lessons.map((l) => (
          <Typography key={l.id}>• {l.title}</Typography>
        ))}
      </div>
      <Button variant="contained" onClick={handleComplete}>
        Mark Next Lesson Complete
      </Button>
    </Box>
  );
};
