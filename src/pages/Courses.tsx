import { useQuery } from "@tanstack/react-query";
import { getCourses } from "../api";
import { Box, CircularProgress, Typography } from "@mui/material";
import { CourseCard } from "../components/CourseCard";
import "./_Course.scss";

export const Courses = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["courses"],
    queryFn: getCourses,
  });

  if (isLoading)
    return (
      <Box className="courses-page">
        <CircularProgress />
      </Box>
    );

  return (
    <Box className="courses-page">
      <Typography variant="h4">Courses</Typography>
      <Box>
        {data?.map((c) => (
          <CourseCard key={c.id} course={c} />
        ))}
      </Box>
    </Box>
  );
};
