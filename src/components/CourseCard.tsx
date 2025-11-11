import { Card, CardContent, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";
import type { Course } from "../types";
import "./_CourseCard.scss";

export const CourseCard: React.FC<{ course: Course }> = ({ course }) => (
  <Card className="course-card">
    <CardContent>
      <Typography variant="h6">{course.title}</Typography>
      <Typography variant="body2">{course.description}</Typography>
      <Button
        component={Link}
        to={`/course/${course.id}`}
        color="primary"
        variant="contained"
      >
        Start
      </Button>
    </CardContent>
  </Card>
);
